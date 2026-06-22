import {
  CleanedOrder,
  InvalidOrderRow,
  OrderStatus,
  OrdersSummary,
  RawOrderRow,
} from './orders.types';

// TODO: add unit tests for normalization and aggregation functions

function parseAmount(value: unknown): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  const parsed = Number(
    String(value).replace('R$', '').replace(',', '.').trim(),
  );

  return parsed;
}

function normalizeStatus(raw: unknown): OrderStatus {
  const normalized = String(raw).toLowerCase().trim();

  const statusMap: Record<string, OrderStatus> = {
    paid: 'paid',
    pending: 'pending',
    cancelled: 'cancelled',
    canceled: 'cancelled',
    refunded: 'refunded',
  };

  return statusMap[normalized] ?? 'unknown';
}

function normalizeCustomerName(name: unknown): string {
  if (name === null || name === undefined) {
    return '';
  }
  return String(name).trim();
}

function normalizeEmail(email: unknown): string | null {
  if (email === null || email === undefined) {
    return null;
  }
  const trimmed = String(email).trim();
  if (trimmed === '') {
    return null;
  }
  if (!trimmed.includes('@')) {
    return null;
  }
  return trimmed;
}

function parseDate(value: unknown): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  const str = String(value).trim();
  if (str === '') {
    return null;
  }

  const date = new Date(str);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return str;
}

function extractFields(row: RawOrderRow) {
  return {
    id: row.id,
    customerName: row.customerName ?? row.client,
    customerEmail: row.customerEmail ?? row.email,
    amount: row.amount ?? row.value,
    status: row.status,
    createdAt: row.createdAt ?? row.date,
  };
}

function transformRow(
  row: RawOrderRow,
  rowIndex: number,
): { cleaned: CleanedOrder } | { invalid: InvalidOrderRow } {
  const fields = extractFields(row);

  const id = fields.id ? String(fields.id) : '';
  const customerName = normalizeCustomerName(fields.customerName);
  const customerEmail = normalizeEmail(fields.customerEmail);
  const amount = parseAmount(fields.amount);
  const status = normalizeStatus(fields.status);
  const createdAt = parseDate(fields.createdAt);

  if (!id) {
    return {
      invalid: {
        row: rowIndex,
        reason: 'Missing ID',
        original: row,
      },
    };
  }

  if (!customerName) {
    return {
      invalid: {
        row: rowIndex,
        reason: 'Missing customer name',
        original: row,
      },
    };
  }

  if (amount === null || Number.isNaN(amount)) {
    return {
      invalid: {
        row: rowIndex,
        reason: 'Invalid or missing amount',
        original: row,
      },
    };
  }

  if (amount < 0) {
    return {
      invalid: {
        row: rowIndex,
        reason: 'Negative amount',
        original: row,
      },
    };
  }

  if (createdAt === null) {
    return {
      invalid: {
        row: rowIndex,
        reason: 'Invalid or missing date',
        original: row,
      },
    };
  }

  return {
    cleaned: {
      id,
      customerName,
      customerEmail,
      amount,
      status,
      createdAt,
    },
  };
}

function aggregateOrders(
  cleanedOrders: CleanedOrder[],
  invalidRows: InvalidOrderRow[],
  totalOrders: number,
): OrdersSummary {
  const ordersByStatus = {
    paid: 0,
    pending: 0,
    cancelled: 0,
    refunded: 0,
    unknown: 0,
  };

  for (const order of cleanedOrders) {
    ordersByStatus[order.status] += 1;
  }

  const paidOrders = cleanedOrders.filter((o) => o.status === 'paid');
  const paidRevenue = paidOrders.reduce((sum, o) => sum + o.amount, 0);
  const averageTicket =
    paidOrders.length > 0 ? paidRevenue / paidOrders.length : 0;

  const customerTotals = new Map<string, number>();
  for (const order of paidOrders) {
    const current = customerTotals.get(order.customerName) ?? 0;
    customerTotals.set(order.customerName, current + order.amount);
  }

  let topCustomer: OrdersSummary['topCustomer'] = null;
  for (const [name, totalSpent] of customerTotals) {
    if (!topCustomer || totalSpent > topCustomer.totalSpent) {
      topCustomer = { name, totalSpent };
    }
  }

  return {
    totalOrders,
    validOrders: cleanedOrders.length,
    invalidOrders: invalidRows.length,
    paidRevenue,
    averageTicket,
    ordersByStatus,
    topCustomer,
    cleanedOrders,
    invalidRows,
  };
}

export function runOrdersEtl(rawRows: RawOrderRow[]): OrdersSummary {
  const cleanedOrders: CleanedOrder[] = [];
  const invalidRows: InvalidOrderRow[] = [];

  rawRows.forEach((row, index) => {
    const result = transformRow(row, index + 1);
    if ('cleaned' in result) {
      cleanedOrders.push(result.cleaned);
    } else {
      invalidRows.push(result.invalid);
    }
  });

  return aggregateOrders(cleanedOrders, invalidRows, rawRows.length);
}
