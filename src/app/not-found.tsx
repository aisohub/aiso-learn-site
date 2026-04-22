import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ background: '#0A1628', color: '#f5f5f7', fontFamily: 'system-ui' }}>
        <div style={{ maxWidth: 600, margin: '10rem auto', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 600 }}>Page not found</h1>
          <p style={{ marginTop: '1rem', color: '#94a3b8' }}>
            The page you requested does not exist.
          </p>
          <Link href="/en" style={{ color: '#A78BFA', marginTop: '2rem', display: 'inline-block' }}>
            ← Back to AISO Learn
          </Link>
        </div>
      </body>
    </html>
  );
}
