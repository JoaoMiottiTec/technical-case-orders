import Link from 'next/link';
import { OrderStatus } from '@/lib/types';

type StatusFilterProps = {
  current: OrderStatus | 'all';
  counts: Record<OrderStatus, number>;
};

const statuses: { value: OrderStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'unknown', label: 'Unknown' },
];

export function StatusFilter({ current, counts }: StatusFilterProps) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h2>Filter by status</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {statuses.map(({ value, label }) => {
          const isActive = current === value;
          const count = value === 'all' ? Object.values(counts).reduce((a, b) => a + b, 0) : counts[value];

          return (
            <Link
              key={value}
              href={value === 'all' ? '/dashboard' : `/dashboard?status=${value}`}
              style={{
                padding: '6px 12px',
                borderRadius: 4,
                border: '1px solid #ccc',
                background: isActive ? '#333' : '#fff',
                color: isActive ? '#fff' : '#333',
                textDecoration: 'none',
                fontSize: 14,
              }}
            >
              {label} ({count})
            </Link>
          );
        })}
      </div>
    </section>
  );
}
