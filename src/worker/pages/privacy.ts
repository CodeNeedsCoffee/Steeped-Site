const LAST_UPDATED = "August 10, 2026";

export function renderPrivacyPage(): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#804B23" />
<title>Privacy Policy — Steeped</title>
<meta name="description" content="Privacy Policy for Steeped: Modern Audiobooks." />
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="shortcut icon" href="/favicon.ico" />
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
  <header>
    <img src="/web-app-manifest-512x512.png" alt="" />
    <a href="/">Steeped</a>
  </header>
  <main>
    <h1>Privacy Policy</h1>
    <p class="updated">Last updated: ${LAST_UPDATED}</p>

    <p>
      Steeped ("Steeped", "the app", "we") is an independent, unofficial client for
      <a href="https://www.audiobookshelf.org/" target="_blank" rel="noopener">Audiobookshelf</a>, an
      open-source, self-hosted media server. Steeped is not affiliated with, endorsed by, or maintained by
      the Audiobookshelf project.
    </p>

    <div class="note">
      The short version: Steeped doesn't have its own backend and doesn't operate any servers. It's a
      client that talks directly to a self-hosted Audiobookshelf server that you provide the address for —
      typically one you or someone you trust runs. We don't collect, see, or store your library, listening
      data, or account information on any server we control, because no such server exists.
    </div>

    <h2>Information You Provide</h2>
    <p>When you set up Steeped, you provide:</p>
    <ul>
      <li>The address (URL) of your Audiobookshelf server</li>
      <li>Your login credentials or API token for that server</li>
    </ul>
    <p>
      This information is sent only to the server address you configure, so that the app can authenticate
      and load your library. It is never sent to us or to any third party.
    </p>

    <h2>Information Stored on Your Device</h2>
    <p>To function, Steeped stores the following locally on your device:</p>
    <ul>
      <li>Your server address and session credentials, in the operating system's secure credential storage
        (Keychain on iOS, Keystore on Android)</li>
      <li>A local cache of your library metadata, listening progress, and settings, in an on-device
        database</li>
      <li>Any audiobooks, e-books, comics, or podcast episodes you choose to download for offline use</li>
      <li>A local debug log of app activity (connection issues, sync failures), used only to help
        troubleshoot problems on your own device — this log stays on your device and is never
        transmitted anywhere automatically</li>
    </ul>
    <p>
      This data lives in the app's local storage on your device and in your own Audiobookshelf server's
      database. Uninstalling the app removes the local copy. We have no access to it and no way to
      retrieve, modify, or delete it on your behalf — that's between you and the server you connect to.
    </p>

    <h2>What We Don't Do</h2>
    <ul>
      <li>We don't operate any servers that receive or store your data</li>
      <li>We don't use analytics, advertising, or crash-reporting SDKs</li>
      <li>We don't sell, share, or transmit your data to any third party</li>
      <li>We don't track you across apps or websites</li>
    </ul>

    <h2>Third-Party Services</h2>
    <p>
      Steeped connects only to the Audiobookshelf server address you configure. If that server integrates
      with other services on your behalf (for example, podcast RSS feeds it subscribes to), those
      connections are made by your server, not by Steeped, and are governed by however you've configured
      that server. Platform features like Android Auto and CarPlay interact with your device's operating
      system to display playback controls, but do not send any additional data to us.
    </p>

    <h2>Children's Privacy</h2>
    <p>
      Steeped is not directed at children under 13, and we do not knowingly collect personal information
      from children. Because Steeped has no backend of its own, it has no mechanism to collect such
      information in the first place.
    </p>

    <h2>Changes to This Policy</h2>
    <p>
      If this policy changes, we'll update the date at the top of this page and, for material changes,
      note it in the app's release notes.
    </p>

    <h2>Contact</h2>
    <p>
      Questions about this policy or the app can be sent to
      <a href="mailto:codeneedscoffee@gmail.com">codeneedscoffee@gmail.com</a>, or filed as an issue on
      <a href="https://github.com/CodeNeedsCoffee/Steeped" target="_blank" rel="noopener">GitHub</a>.
    </p>
  </main>
  <footer>
    &copy; ${new Date().getFullYear()} CodeNeedsCoffee — Steeped is an independent, unofficial project, not
    affiliated with Audiobookshelf.
  </footer>
</body>
</html>`;
}
