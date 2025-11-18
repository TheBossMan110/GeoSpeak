# GeoSpeak - AI Translation App

A full-stack translation application with Next.js frontend and Flask backend.

## Features

- AI-powered translation using Google Gemini
- User authentication and session management
- Translation history with Turso database
- Microphone input and text-to-speech
- Responsive UI with Tailwind CSS and shadcn/ui

## Setup Instructions

### 1. Install Dependencies

**Frontend (Next.js):**
\`\`\`bash
npm install
\`\`\`

**Backend (Flask):**
\`\`\`bash
cd backend
pip install -r requirements.txt
\`\`\`

### 2. Environment Variables

Copy `.env.local` to your project root. The file already contains your API keys:

\`\`\`env
GOOGLE_GENERATIVE_AI_API_KEY="AIzaSyDiiKckUhPSjbgtoVWA4oflsGW8wEviwLY"
TURSO_DATABASE_URL="libsql://geospeak-thebossman.aws-ap-northeast-1.turso.io"
TURSO_AUTH_TOKEN="eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9..."
NEXT_PUBLIC_API_URL="http://localhost:5000"
\`\`\`

### 3. Run the Application

**Start Flask Backend:**
\`\`\`bash
cd backend
python app.py
\`\`\`
The Flask server will run on http://localhost:5000

**Start Next.js Frontend:**
\`\`\`bash
npm run dev
\`\`\`
The Next.js app will run on http://localhost:3000

### 4. Test the Application

1. Open http://localhost:3000
2. Sign up for a new account or login
3. Go to /translate and test the translation feature
4. Check /history to see saved translations

## API Endpoints

- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/translate` - Translate text
- `GET /api/history` - Get translation history
- `POST /api/history` - Save translation to history
- `POST /api/retrieve` - Retrieve similar examples
- `GET /api/health` - Health check

## Database

The app uses SQLite locally for development. In production, it can be configured to use Turso (libSQL) for cloud storage.

## Error Handling

All API endpoints return structured JSON errors with helpful messages. The frontend displays these errors in the UI.
\`\`\`

```typescriptreact file="app/api/auth/login/route.ts" isDeleted="true"
...deleted...
