import Link from 'next/link';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Orders Intelligence</h1>
      <p>Technical case — orders dashboard with ETL.</p>
      <p>
        <Link href="/dashboard">Open dashboard</Link>
      </p>
    </main>
  );
}
