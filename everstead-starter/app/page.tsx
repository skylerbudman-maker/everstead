export default function Home() {
  return (
    <main className="container">
      <h1>Everstead Starter</h1>
      <div className="card">
        <p>Your Next.js + Prisma app is running.</p>
        <p>DB health check: <a href="/api/health" target="_blank" rel="noreferrer">/api/health</a></p>
        <p>Next steps: set your <code>DATABASE_URL</code> on Vercel, run Prisma migrations locally, and push to GitHub.</p>
      </div>
    </main>
  );
}
