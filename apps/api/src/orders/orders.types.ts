export type OrderStatus =
  | 'paid'
  | 'pending'
  | 'cancelled'
  | 'refunded'
  | 'unknown';

export type CleanedOrder = {
  id: string;
  customerName: string;
  customerEmail: string | null;
  amount: number;
  status: OrderStatus;
  createdAt: string;
};

export type InvalidOrderRow = {
  row: number;
  reason: string;
  original: unknown;
};

export type OrdersSummary = {
  totalOrders: number;
  validOrders: number;
  invalidOrders: number;
  paidRevenue: number;
  averageTicket: number;
  ordersByStatus: {
    paid: number;
    pending: number;
    cancelled: number;
    refunded: number;
    unknown: number;
  };
  topCustomer: {
    name: string;
    totalSpent: number;
  } | null;
  cleanedOrders: CleanedOrder[];
  invalidRows: InvalidOrderRow[];
};

export type RawOrderRow = Record<string, unknown>;
