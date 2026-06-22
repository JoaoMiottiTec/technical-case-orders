import { CSSProperties } from 'react';
import { OrdersSummary } from '@/lib/types';
import { formatCurrency } from '@/lib/api';

type SummaryCardsProps = {
  summary: OrdersSummary;
};

const cardStyle: CSSProperties = {
  border: '1px solid #ddd',
  borderRadius: 6,
  padding: '1rem',
  background: '#fafafa',
};

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    { label: 'Total raw orders', value: String(summary.totalOrders) },
    { label: 'Valid orders', value: String(summary.validOrders) },
    { label: 'Invalid orders', value: String(summary.invalidOrders) },
    {
      label: 'Paid revenue',
      value: formatCurrency(summary.paidRevenue),
      highlight: Number.isNaN(summary.paidRevenue),
    },
    {
      label: 'Average ticket',
      value: formatCurrency(summary.averageTicket),
      highlight: Number.isNaN(summary.averageTicket),
    },
    {
      label: 'Top customer',
      value: summary.topCustomer
        ? `${summary.topCustomer.name} (${formatCurrency(summary.topCustomer.totalSpent)})`
        : '—',
    },
  ];

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h2>Summary</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
        }}
      >
        {cards.map((card) => (
          <div
            key={card.label}
            style={{
              ...cardStyle,
              borderColor: card.highlight ? '#e74c3c' : '#ddd',
            }}
          >
            <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>{card.label}</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>{card.value}</div>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: '1.5rem' }}>Orders by status</h3>
      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', listStyle: 'none', padding: 0 }}>
        {Object.entries(summary.ordersByStatus).map(([status, count]) => (
          <li key={status} style={cardStyle}>
            <strong>{status}:</strong> {count}
          </li>
        ))}
      </ul>
    </section>
  );
}
