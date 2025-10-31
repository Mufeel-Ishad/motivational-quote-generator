'use client';

import { useState } from 'react';

export default function HomePage() {
  const [theme, setTheme] = useState('');
  const [quote, setQuote] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function generate(t: string) {
    setBusy(true);
    setStatus('Generating...');
    setQuote('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: t })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to generate quote');
      setQuote(data.quote);
      setStatus('');
    } catch (err: any) {
      setStatus(err?.message || 'Something went wrong');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ width: '100%', maxWidth: 680 }}>
      <h1 style={{ margin: '0 0 4px', fontSize: 28 }}>Motivational Quote Generator</h1>
      <p style={{ margin: '0 0 16px', color: '#9aa7b4' }}>
        Enter a theme and get a fresh, short motivational quote.
      </p>
      <form onSubmit={(e) => { e.preventDefault(); if (theme.trim()) generate(theme.trim()); }} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          type="text"
          placeholder="e.g., discipline, hard work, focus"
          maxLength={80}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          required
          style={{ flex: 1, padding: '12px 14px', borderRadius: 10, background: '#151722', color: '#e9eef5', border: '1px solid #26293a', outline: 'none' }}
        />
        <button type="submit" disabled={busy} style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid #26293a', background: '#7c3aed', color: 'white', fontWeight: 600, cursor: busy ? 'not-allowed' : 'pointer' }}>Generate</button>
      </form>
      <div aria-live="polite" style={{ minHeight: 22, color: '#9aa7b4', marginBottom: 8 }}>{status}</div>

      {quote ? (
        <section style={{ border: '1px solid #26293a', background: '#151722', borderRadius: 14, padding: 18 }}>
          <p style={{ fontSize: 20, lineHeight: 1.6, margin: 0 }}>{quote}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => generate(theme.trim())} disabled={busy} style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid #26293a', background: '#7c3aed', color: 'white', fontWeight: 600 }}>Another quote</button>
            <button onClick={async () => { if (!quote) return; try { await navigator.clipboard.writeText(quote); setStatus('Copied to clipboard!'); setTimeout(() => setStatus(''), 1200); } catch { setStatus('Copy failed'); } }} style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid #26293a', background: '#151722', color: '#e9eef5', fontWeight: 600 }}>Copy</button>
          </div>
        </section>
      ) : null}

      <footer style={{ marginTop: 16 }}>
        <a href="/api/health" target="_blank" rel="noopener noreferrer" style={{ color: '#9aa7b4', textDecoration: 'none' }}>Health</a>
      </footer>
    </main>
  );
}


