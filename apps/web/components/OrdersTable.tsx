import { CSSProperties } from 'react';
import { CleanedOrder } from '@/lib/types';
import { formatCurrency } from '@/lib/api';

type OrdersTableProps = {
  orders: CleanedOrder[];
};

const cellStyle: CSSProperties = {
  border: '1px solid #ddd',
  padding: '8px',
  textAlign: 'left',
};

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <section style={{ marginTop: '2rem' }}>
      <h2>Processed orders ({orders.length})</h2>
      {orders.length === 0 ? (
        <p>No orders match the selected filter.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: '#f5f5f5' }}>
                <th style={cellStyle}>ID</th>
                <th style={cellStyle}>Customer</th>
                <th style={cellStyle}>Email</th>
                <th style={cellStyle}>Amount</th>
                <th style={cellStyle}>Status</th>
                <th style={cellStyle}>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={`${order.id}-${order.createdAt}-${order.amount}`}>
                  <td style={cellStyle}>{order.id}</td>
                  <td style={cellStyle}>{order.customerName}</td>
                  <td style={cellStyle}>{order.customerEmail ?? '—'}</td>
                  <td style={cellStyle}>{formatCurrency(order.amount)}</td>
                  <td style={cellStyle}>{order.status}</td>
                  <td style={cellStyle}>{order.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
