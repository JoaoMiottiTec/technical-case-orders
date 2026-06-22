import { CSSProperties } from 'react';
import { SummaryCards } from '@/components/SummaryCards';
import { OrdersTable } from '@/components/OrdersTable';
import { StatusFilter } from '@/components/StatusFilter';
import { fetchOrdersSummary } from '@/lib/api';
import { OrderStatus } from '@/lib/types';

type DashboardPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const statusFilter = (params.status as OrderStatus | 'all' | undefined) ?? 'all';

  try {
    const summary = await fetchOrdersSummary();

    const filteredOrders =
      statusFilter === 'all'
        ? summary.cleanedOrders
        : summary.cleanedOrders.filter((order) => order.status === statusFilter);

    return (
      <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif', maxWidth: 1200, margin: '0 auto' }}>
        <h1>Orders Dashboard</h1>
        <p style={{ color: '#555' }}>
          Order summary after ETL. Investigate whether the numbers match expectations.
        </p>

        <SummaryCards summary={summary} />
        <StatusFilter current={statusFilter} counts={summary.ordersByStatus} />
        <OrdersTable orders={filteredOrders} />
        <InvalidRowsSection rows={summary.invalidRows} />
      </main>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return (
      <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
        <h1>Orders Dashboard</h1>
        <div
          style={{
            padding: '1rem',
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: 4,
            color: '#900',
          }}
        >
          <strong>Failed to load data:</strong> {message}
        </div>
        <p style={{ marginTop: '1rem', color: '#555' }}>
          Make sure the API is running at {process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'}.
        </p>
      </main>
    );
  }
}

function InvalidRowsSection({ rows }: { rows: { row: number; reason: string; original: unknown }[] }) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Invalid rows ({rows.length})</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={cellStyle}>Row</th>
            <th style={cellStyle}>Reason</th>
            <th style={cellStyle}>Original</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.row}>
              <td style={cellStyle}>{row.row}</td>
              <td style={cellStyle}>{row.reason}</td>
              <td style={cellStyle}>
                <code style={{ fontSize: 12 }}>{JSON.stringify(row.original)}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const cellStyle: CSSProperties = {
  border: '1px solid #ddd',
  padding: '8px',
  textAlign: 'left',
  verticalAlign: 'top',
};
