import { OrdersSummary } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export async function fetchOrdersSummary(): Promise<OrdersSummary> {
  const response = await fetch(`${API_URL}/orders/summary`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch summary: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<OrdersSummary>;
}

export function formatCurrency(value: number): string {
  if (Number.isNaN(value)) {
    return 'NaN';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
