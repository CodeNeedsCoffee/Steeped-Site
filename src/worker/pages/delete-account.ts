// Where the app stores send people who want to delete a Percolate account.
export function renderDeleteAccountPage(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Delete your account — Steeped</title>
  <style>
  :root {
    --brand: #804B23;
    --bg: #ffffff;
    --fg: #1a1a1a;
    --muted: #5a5a5a;
    --border: #e5e5e5;
    --card: #faf8f6;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #18181b;
      --fg: #f2f2f2;
      --muted: #a1a1aa;
      --border: #333338;
      --card: #202023;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--fg);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    line-height: 1.6;
  }
  header {
    border-bottom: 1px solid var(--border);
    padding: 1.25rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  header img { width: 32px; height: 32px; }
  header a {
    color: var(--fg);
    text-decoration: none;
    font-weight: 700;
    font-size: 1.1rem;
  }
  main {
    max-width: 720px;
    margin: 0 auto;
    padding: 2.5rem 1.5rem 4rem;
  }
  h1 { font-size: 1.9rem; margin-bottom: 0.25rem; }
  .updated { color: var(--muted); font-size: 0.9rem; margin-bottom: 2rem; }
  h2 {
    font-size: 1.25rem;
    color: var(--brand);
    margin-top: 2.25rem;
    margin-bottom: 0.5rem;
  }
  p, li { color: var(--fg); }
  ul { padding-left: 1.25rem; }
  a { color: var(--brand); }
  .note {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1rem 1.25rem;
    margin: 1.5rem 0;
    font-size: 0.95rem;
    color: var(--muted);
  }
  footer {
    border-top: 1px solid var(--border);
    text-align: center;
    padding: 1.5rem;
    color: var(--muted);
    font-size: 0.85rem;
  }
</style>
</head>
<body>
  <header><a href="/">Steeped</a></header>
  <main>
    <h1>Delete your Percolate account</h1>
    <p>Steeped accounts exist only on Percolate servers. Audiobookshelf accounts belong to that server; ask
      whoever runs it.</p>
    <h2>In the app</h2>
    <p>Sign in to Percolate, open the menu and choose <strong>Delete account</strong>.</p>
    <h2>Without the app</h2>
    <p>Email <a href="mailto:codeneedscoffee@gmail.com?subject=Delete%20my%20account">codeneedscoffee@gmail.com</a>
      from the address you sign in with. We delete accounts on the server we run within 30 days. If you joined
      someone else's server, ask them.</p>
    <h2>What is deleted</h2>
    <p>Your account, the child accounts you look after, and the data tied to them: your uploads, progress,
      notes, ratings, messages and notification addresses. Copies in server backups remain until those backups
      are replaced.</p>
    <p><a href="/privacy">Privacy policy</a></p>
  </main>
</body>
</html>`;
}
