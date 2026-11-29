const SYNC_FILENAME = 'yuno-2-sync.json'

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Cache-Control', 'no-store')
}

function githubHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
    'User-Agent': 'Yuno2-Vercel-Sync',
  }
}

export default async function handler(req, res) {
  setCorsHeaders(res)

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  const token = process.env.YUNO_SYNC_GITHUB_TOKEN
  const gistId = process.env.YUNO_SYNC_GIST_ID

  if (!token || !gistId) {
    res.status(503).json({ ok: false, error: 'Vercel Cloud-Sync nicht konfiguriert.' })
    return
  }

  const gistUrl = `https://api.github.com/gists/${encodeURIComponent(gistId)}`

  try {
    if (req.method === 'GET') {
      const ghRes = await fetch(gistUrl, { headers: githubHeaders(token) })
      if (!ghRes.ok) {
        res.status(502).json({ ok: false, error: `Gist-Abruf fehlgeschlagen (${ghRes.status})` })
        return
      }
      const data = await ghRes.json()
      const raw = data?.files?.[SYNC_FILENAME]?.content
      const state = raw ? JSON.parse(raw) : null
      res.status(200).json({ ok: true, state, syncedAt: new Date().toISOString() })
      return
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
      const state = body?.state
      if (!state || typeof state !== 'object' || typeof state.xp !== 'number') {
        res.status(400).json({ ok: false, error: 'Ungültiger Yuno-Lernstand.' })
        return
      }

      const serialized = JSON.stringify(state, null, 2)
      if (serialized.length > 2_000_000) {
        res.status(413).json({ ok: false, error: 'Payload zu groß.' })
        return
      }

      const ghRes = await fetch(gistUrl, {
        method: 'PATCH',
        headers: githubHeaders(token),
        body: JSON.stringify({
          files: {
            [SYNC_FILENAME]: {
              content: serialized,
            },
          },
        }),
      })

      if (!ghRes.ok) {
        res.status(502).json({ ok: false, error: `Gist-Speichern fehlgeschlagen (${ghRes.status})` })
        return
      }

      res.status(200).json({ ok: true, syncedAt: new Date().toISOString() })
      return
    }

    res.status(405).json({ ok: false, error: 'Method Not Allowed' })
  } catch (err) {
    res.status(500).json({ ok: false, error: err instanceof Error ? err.message : 'Serverfehler' })
  }
}
