from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
import os
from dotenv import load_dotenv
import bcrypt
import sqlite3
import json
import requests
from datetime import datetime, timedelta
import secrets
import google.generativeai as genai
from typing import List, Dict, Any
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

load_dotenv('../.env.local')

app = Flask(__name__)
CORS(app, supports_credentials=True)

# Configure Gemini
genai.configure(api_key=os.getenv('GOOGLE_GENERATIVE_AI_API_KEY'))

# Database setup
def get_db():
    """Get database connection"""
    db_url = os.getenv('TURSO_DATABASE_URL')
    auth_token = os.getenv('TURSO_AUTH_TOKEN')
    
    if not db_url or not auth_token:
        return None
    
    try:
        import libsql_experimental as libsql
        return libsql.connect(database=db_url, auth_token=auth_token)
    except ImportError:
        # Fallback to HTTP API if libsql not available
        return TursoHTTPConnection(db_url, auth_token)

class TursoHTTPConnection:
    """HTTP-based Turso connection fallback"""
    def __init__(self, db_url, auth_token):
        # Normalize URL for HTTP API
        self.db_url = db_url.replace('libsql://', 'https://').replace(':443', '')
        self.auth_token = auth_token
        self.base_url = f"{self.db_url}/v1/execute"

    def cursor(self):
        return TursoHTTPCursor(self.base_url, self.auth_token)

    def commit(self):
        pass

    def close(self):
        pass


class TursoHTTPCursor:
    """HTTP-based cursor for Turso"""
    def __init__(self, base_url, auth_token):
        self.base_url = base_url
        self.auth_token = auth_token
        self.results = []

    def execute(self, query, params=None):
        headers = {
            'Authorization': f'Bearer {self.auth_token}',
            'Content-Type': 'application/json'
        }

        # ✅ FIX: Wrap SQL + args inside "stmt" per new Turso API spec
        data = {
            'stmt': {
                'sql': query,
                'args': list(params) if params else []
            }
        }

        try:
            response = requests.post(self.base_url, json=data, headers=headers)

            if response.status_code == 200:
                result = response.json()
                if 'results' in result and result['results']:
                    rows = result['results'][0].get('rows', [])
                    columns = result['results'][0].get('columns', [])
                    self.results = [dict(zip(columns, row)) for row in rows]
                else:
                    self.results = []
            else:
                response_data = (
                    response.json()
                    if response.headers.get('content-type', '').startswith('application/json')
                    else response.text
                )
                if 'already exists' not in str(response_data).lower():
                    print(f"Database warning: {response_data}")
                self.results = []
        except Exception as e:
            print(f"Database connection warning: {e}")
            self.results = []

    def fetchone(self):
        return self.results[0] if self.results else None

    def fetchall(self):
        return self.results

def ensure_schema():
    """Ensure database schema exists"""
    conn = get_db()
    if not conn:
        return
    
    cursor = conn.cursor()
    
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
    existing_tables = {row.get('name', '') for row in cursor.fetchall()}
    
    schema_queries = [
        ('users', '''CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )'''),
        
        ('sessions', '''CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
            user_id TEXT NOT NULL,
            token TEXT UNIQUE NOT NULL,
            expires_at DATETIME NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )'''),
        
        ('translation_history', '''CREATE TABLE IF NOT EXISTS translation_history (
            id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
            user_id TEXT,
            source_text TEXT NOT NULL,
            translated_text TEXT NOT NULL,
            source_lang TEXT NOT NULL,
            target_lang TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )'''),
        
        ('bilingual_examples', '''CREATE TABLE IF NOT EXISTS bilingual_examples (
            id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
            source_text TEXT NOT NULL,
            target_text TEXT NOT NULL,
            source_lang TEXT NOT NULL,
            target_lang TEXT NOT NULL,
            embedding TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )''')
    ]
    
    for table_name, query in schema_queries:
        if table_name not in existing_tables:
            try:
                cursor.execute(query)
            except Exception as e:
                print(f"Schema creation warning for {table_name}: {e}")

    conn.commit()
    conn.close()

def get_current_user():
    """Get current user from session token"""
    token = request.cookies.get('gs_session')
    if not token:
        return None
    
    conn = get_db()
    if not conn:
        return None
    
    cursor = conn.cursor()
    cursor.execute('''
        SELECT u.id, u.name, u.email
        FROM sessions s JOIN users u ON u.id = s.user_id
        WHERE s.token = ? AND datetime(s.expires_at) > datetime('now')
        LIMIT 1
    ''', (token,))
    
    user = cursor.fetchone()
    conn.close()
    
    if user:
        return {'id': user['id'], 'name': user['name'], 'email': user['email']}
    return None

def cosine_sim(a: List[float], b: List[float]) -> float:
    """Calculate cosine similarity between two vectors"""
    if not a or not b:
        return 0.0
    
    a_arr = np.array(a)
    b_arr = np.array(b)
    
    if len(a_arr) == 0 or len(b_arr) == 0:
        return 0.0
    
    return cosine_similarity([a_arr], [b_arr])[0][0]

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'time': int(datetime.now().timestamp() * 1000)})

# Auth endpoints
@app.route('/api/auth/signup', methods=['POST'])
def signup():
    try:
        ensure_schema()
        data = request.get_json()
        
        if not data or not all(k in data for k in ['name', 'email', 'password']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        name = data['name'].strip()
        email = data['email'].strip().lower()
        password = data['password']
        
        if len(name) < 2:
            return jsonify({'error': 'Name must be at least 2 characters'}), 400
        if len(password) < 8:
            return jsonify({'error': 'Password must be at least 8 characters'}), 400
        
        conn = get_db()
        if not conn:
            return jsonify({'error': 'Database not configured'}), 501
        
        cursor = conn.cursor()
        
        # Check if user exists
        cursor.execute('SELECT id FROM users WHERE email = ?', (email,))
        if cursor.fetchone():
            conn.close()
            return jsonify({'error': 'Email already in use'}), 409
        
        # Create user
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        user_id = secrets.token_hex(16)
        
        cursor.execute('''
            INSERT INTO users (id, name, email, password_hash)
            VALUES (?, ?, ?, ?)
        ''', (user_id, name, email, password_hash))
        
        # Create session
        token = secrets.token_hex(32)
        expires_at = datetime.now() + timedelta(days=30)
        
        cursor.execute('''
            INSERT INTO sessions (user_id, token, expires_at)
            VALUES (?, ?, ?)
        ''', (user_id, token, expires_at.isoformat()))
        
        conn.commit()
        conn.close()
        
        # Set cookie
        response = make_response(jsonify({'message': 'Signup successful'}))
        response.set_cookie('gs_session', token, httponly=True, secure=True, 
                          samesite='Lax', expires=expires_at)
        
        return response
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        ensure_schema()
        data = request.get_json()
        
        if not data or not all(k in data for k in ['email', 'password']):
            return jsonify({'error': 'Missing email or password'}), 400
        
        email = data['email'].strip().lower()
        password = data['password']
        
        conn = get_db()
        if not conn:
            return jsonify({'error': 'Database not configured'}), 501
        
        cursor = conn.cursor()
        cursor.execute('SELECT id, password_hash FROM users WHERE email = ?', (email,))
        user = cursor.fetchone()
        
        if not user or not bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
            conn.close()
            return jsonify({'error': 'Invalid credentials'}), 401
        
        # Create session
        token = secrets.token_hex(32)
        expires_at = datetime.now() + timedelta(days=30)
        
        cursor.execute('''
            INSERT INTO sessions (user_id, token, expires_at)
            VALUES (?, ?, ?)
        ''', (user['id'], token, expires_at.isoformat()))
        
        conn.commit()
        conn.close()
        
        # Set cookie
        response = make_response(jsonify({'message': 'Login successful'}))
        response.set_cookie('gs_session', token, httponly=True, secure=True,
                          samesite='Lax', expires=expires_at)
        
        return response
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    try:
        token = request.cookies.get('gs_session')
        if token:
            conn = get_db()
            if conn:
                cursor = conn.cursor()
                cursor.execute('DELETE FROM sessions WHERE token = ?', (token,))
                conn.commit()
                conn.close()
        
        response = make_response(jsonify({'message': 'Logged out'}))
        response.set_cookie('gs_session', '', expires=0)
        return response
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/auth/me', methods=['GET'])
def me():
    user = get_current_user()
    return jsonify({'user': user})

# Translation endpoint
@app.route('/api/translate', methods=['POST'])
def translate():
    try:
        data = request.get_json()
        
        if not data or not all(k in data for k in ['text', 'sourceLang', 'targetLang']):
            return jsonify({'error': 'Missing required fields: text, sourceLang, targetLang'}), 400
        
        text = data['text'].strip()
        source_lang = data['sourceLang']
        target_lang = data['targetLang']
        top_k = data.get('topK', 4)
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        if not os.getenv('GOOGLE_GENERATIVE_AI_API_KEY'):
            return jsonify({'error': 'Translation service not configured (missing GOOGLE_GENERATIVE_AI_API_KEY)'}), 503
        
        context_pairs = []
        
        try:
            # Get embedding
            model = genai.GenerativeModel('gemini-2.0-flash')
            embedding_response = genai.embed_content(
                model="models/text-embedding-004",
                content=text
            )
            embedding = embedding_response['embedding']
            
            # Retrieve similar examples
            if top_k > 0:
                conn = get_db()
                if conn:
                    ensure_schema()
                    cursor = conn.cursor()
                    cursor.execute('''
                        SELECT source_text, target_text, embedding
                        FROM bilingual_examples
                        WHERE source_lang = ? AND target_lang = ?
                        LIMIT 500
                    ''', (source_lang, target_lang))
                    
                    examples = cursor.fetchall()
                    scored = []
                    
                    for example in examples:
                        try:
                            stored_embedding = json.loads(example['embedding'] or '[]')
                            score = cosine_sim(embedding, stored_embedding) if stored_embedding else 0
                            scored.append({
                                'source_text': example['source_text'],
                                'target_text': example['target_text'],
                                'score': score
                            })
                        except:
                            continue
                    
                    # Sort by score and take top K
                    scored.sort(key=lambda x: x['score'], reverse=True)
                    context_pairs = scored[:top_k]
                    conn.close()
        except Exception as e:
            print(f"Retrieval warning: {e}")
            context_pairs = []
        
        # Build context
        if context_pairs:
            context_block = f"Here are {len(context_pairs)} relevant examples from a trusted bilingual corpus:\n"
            for i, pair in enumerate(context_pairs):
                context_block += f"{i+1}. {pair['source_text']} => {pair['target_text']}\n"
        else:
            context_block = "No examples available. Translate faithfully using context and idioms."
        
        try:
            # Generate translation
            model = genai.GenerativeModel('gemini-2.0-flash')
            prompt = f"""Task: Translate from {source_lang} to {target_lang}.

Context:
{context_block}

Source:
{text}

Output:
Return only the translation."""
            
            response = model.generate_content(
                prompt,
                generation_config=genai.types.GenerationConfig(temperature=0.2)
            )
            
            translation = response.text.strip()
            
            return jsonify({'translation': translation})
            
        except Exception as e:
            error_str = str(e).lower()
            if 'quota' in error_str or '429' in error_str or 'rate limit' in error_str:
                return jsonify({
                    'error': 'Translation service temporarily unavailable due to quota limits. Please try again in a few minutes.'
                }), 429
            else:
                return jsonify({
                    'error': f'Translation failed: {str(e)}'
                }), 500
        
    except Exception as e:
        return jsonify({'error': f'Translation request failed: {str(e)}'}), 500

# History endpoints
@app.route('/api/history', methods=['GET'])
def get_history():
    try:
        ensure_schema()
        conn = get_db()
        if not conn:
            return jsonify({'items': []})
        
        user = get_current_user()
        cursor = conn.cursor()
        
        if user:
            cursor.execute('''
                SELECT id, source_lang, target_lang, source_text, translated_text, created_at
                FROM translation_history
                WHERE user_id = ?
                ORDER BY created_at DESC
                LIMIT 200
            ''', (user['id'],))
        else:
            cursor.execute('''
                SELECT id, source_lang, target_lang, source_text, translated_text, created_at
                FROM translation_history
                ORDER BY created_at DESC
                LIMIT 100
            ''')
        
        items = []
        for row in cursor.fetchall():
            items.append({
                'id': row['id'],
                'sourceLang': row['source_lang'],
                'targetLang': row['target_lang'],
                'sourceText': row['source_text'],
                'translatedText': row['translated_text'],
                'createdAt': row['created_at']
            })
        
        conn.close()
        return jsonify({'items': items})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/history', methods=['POST'])
def save_history():
    try:
        ensure_schema()
        data = request.get_json()
        
        if not data or not all(k in data for k in ['sourceLang', 'targetLang', 'sourceText', 'translatedText']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        conn = get_db()
        if not conn:
            return jsonify({'error': 'Database not configured'}), 501
        
        user = get_current_user()
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO translation_history (user_id, source_lang, target_lang, source_text, translated_text)
            VALUES (?, ?, ?, ?, ?)
        ''', (
            user['id'] if user else None,
            data['sourceLang'],
            data['targetLang'],
            data['sourceText'],
            data['translatedText']
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({'message': 'Saved'}), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Retrieve endpoint
@app.route('/api/retrieve', methods=['POST'])
def retrieve():
    try:
        data = request.get_json()
        
        if not data or not all(k in data for k in ['text', 'sourceLang', 'targetLang']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        if not os.getenv('GOOGLE_GENERATIVE_AI_API_KEY'):
            return jsonify({'error': 'Embedding service not configured (missing GOOGLE_GENERATIVE_AI_API_KEY)'}), 503
        
        text = data['text']
        source_lang = data['sourceLang']
        target_lang = data['targetLang']
        top_k = data.get('topK', 5)
        
        # Get embedding
        embedding_response = genai.embed_content(
            model="models/text-embedding-004",
            content=text
        )
        embedding = embedding_response['embedding']
        
        conn = get_db()
        if not conn:
            return jsonify({'items': []})
        
        ensure_schema()
        cursor = conn.cursor()
        cursor.execute('''
            SELECT id, source_text, target_text, embedding
            FROM bilingual_examples
            WHERE source_lang = ? AND target_lang = ?
            LIMIT 500
        ''', (source_lang, target_lang))
        
        examples = cursor.fetchall()
        scored = []
        
        for example in examples:
            try:
                stored_embedding = json.loads(example['embedding'] or '[]')
                score = cosine_sim(embedding, stored_embedding) if stored_embedding else 0
                scored.append({
                    'id': example['id'],
                    'source_text': example['source_text'],
                    'target_text': example['target_text'],
                    'score': score
                })
            except:
                continue
        
        # Sort by score and take top K
        scored.sort(key=lambda x: x['score'], reverse=True)
        items = [{'id': item['id'], 'source_text': item['source_text'], 'target_text': item['target_text']} 
                for item in scored[:top_k]]
        
        conn.close()
        return jsonify({'items': items})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Starting Flask backend...")
    
    db_configured = bool(os.getenv('TURSO_DATABASE_URL') and os.getenv('TURSO_AUTH_TOKEN'))
    ai_configured = bool(os.getenv('GOOGLE_GENERATIVE_AI_API_KEY'))
    
    print(f"Database configured: {'Yes' if db_configured else 'No'}")
    print(f"Gemini AI configured: {'Yes' if ai_configured else 'No'}")
    
    if db_configured:
        ensure_schema()
        print("Database schema initialized")
    
    print("Backend running on http://localhost:5000")
    app.run(debug=True, port=5000, host='0.0.0.0')
