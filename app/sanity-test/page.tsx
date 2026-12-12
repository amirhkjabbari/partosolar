import { client } from '@/lib/sanity/client'

export const dynamic = 'force-dynamic'

export default async function SanityTestPage() {
  let status = 'unknown'
  let count = 0
  let error = ''
  try {
    const data = await client.fetch('*[_type == "product"]')
    count = data.length
    status = 'SUCCESS'
  } catch (e) {
    status = 'FAILED'
    error = String(e.message || e)
  }
  return (
    <div style={{ padding: '40px', fontFamily: 'monospace', background: '#0a1628', color: 'white', minHeight: '100vh' }}>
      <h1 style={{ color: status === 'SUCCESS' ? '#4ade80' : '#ef4444' }}>
        Sanity API Test: {status}
      </h1>
      <p>Products found: <strong>{count}</strong></p>
      {error && <pre style={{ color: '#ef4444', whiteSpace: 'pre-wrap', marginTop: '20px' }}>{error}</pre>}
    </div>
  )
}
