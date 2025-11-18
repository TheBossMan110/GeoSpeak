"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

type Item = {
  id: string
  createdAt: string
  sourceLang: string
  targetLang: string
  sourceText: string
  translatedText: string
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export function HistoryTable() {
  const [items, setItems] = useState<Item[]>([])
  const [q, setQ] = useState("")
  const [page, setPage] = useState(1)
  const [error, setError] = useState("")
  const size = 8

  useEffect(() => {
    refresh()
  }, [])

  async function refresh() {
    setError("")
    try {
      const res = await fetch(`${API_URL}/api/history`, {
        headers: { Accept: "application/json" },
        credentials: "include",
      })
      const isJson = res.headers.get("content-type")?.includes("application/json")
      if (!res.ok) {
        const msg = isJson ? (await res.json())?.error : await res.text()
        throw new Error(msg || `Failed to load history (HTTP ${res.status})`)
      }
      const j = isJson ? await res.json() : { items: [] }
      const rows = (j.items || []) as Item[]
      setItems(rows)
    } catch (e: any) {
      setError(e?.message || "Failed to load history")
      setItems([])
    }
  }

  const filtered = useMemo(() => {
    const qq = q.toLowerCase()
    return items.filter(
      (i) =>
        i.sourceText.toLowerCase().includes(qq) ||
        i.translatedText.toLowerCase().includes(qq) ||
        i.sourceLang.toLowerCase().includes(qq) ||
        i.targetLang.toLowerCase().includes(qq),
    )
  }, [items, q])

  const pages = Math.max(1, Math.ceil(filtered.length / size))
  const start = (page - 1) * size
  const slice = filtered.slice(start, start + size)

  function exportCSV() {
    const rows = [
      ["Date", "Source Lang", "Target Lang", "Source", "Translation"],
      ...items.map((i) => [
        new Date(i.createdAt).toLocaleString(),
        i.sourceLang,
        i.targetLang,
        i.sourceText.replaceAll("\n", " "),
        i.translatedText.replaceAll("\n", " "),
      ]),
    ]
    const csv = rows.map((r) => r.map((v) => `"${v.replaceAll('"', '""')}"`).join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "geospeak-history.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input placeholder="Filter…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" onClick={exportCSV}>
            Export CSV
          </Button>
          <Button variant="outline" onClick={refresh}>
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="overflow-x-auto rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Languages</TableHead>
              <TableHead>Original Text</TableHead>
              <TableHead>Translation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {slice.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {r.sourceLang} → {r.targetLang}
                </TableCell>
                <TableCell className="max-w-[360px] truncate" title={r.sourceText}>
                  {r.sourceText}
                </TableCell>
                <TableCell className="max-w-[360px] truncate" title={r.translatedText}>
                  {r.translatedText}
                </TableCell>
              </TableRow>
            ))}
            {slice.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-muted-foreground">
                  No results
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-center gap-2">
        <Button variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))}>
          Prev
        </Button>
        {Array.from({ length: pages }).map((_, i) => {
          const idx = i + 1
          const active = idx === page
          return (
            <Button key={idx} variant={active ? "default" : "outline"} onClick={() => setPage(idx)}>
              {idx}
            </Button>
          )
        })}
        <Button variant="outline" onClick={() => setPage((p) => Math.min(pages, p + 1))}>
          Next
        </Button>
      </div>
    </div>
  )
}
