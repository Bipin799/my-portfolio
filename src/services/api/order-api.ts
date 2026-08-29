// projects-imports
import { Order } from '../../features/order/types';

const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Alice Johnson',
    customerEmail: 'alice@example.com',
    status: 'Completed',
    total: 1250.0,
    date: '2026-08-28T10:00:00Z',
  },
  {
    id: 'ORD-002',
    customerName: 'Bob Smith',
    customerEmail: 'bob@example.com',
    status: 'Processing',
    total: 450.5,
    date: '2026-08-29T09:15:00Z',
  },
  {
    id: 'ORD-003',
    customerName: 'Charlie Brown',
    customerEmail: 'charlie@example.com',
    status: 'Pending',
    total: 75.25,
    date: '2026-08-29T11:45:00Z',
  },
  {
    id: 'ORD-004',
    customerName: 'Diana Prince',
    customerEmail: 'diana@example.com',
    status: 'Completed',
    total: 3400.0,
    date: '2026-08-27T14:20:00Z',
  },
  {
    id: 'ORD-005',
    customerName: 'Evan Wright',
    customerEmail: 'evan@example.com',
    status: 'Cancelled',
    total: 120.0,
    date: '2026-08-29T12:05:00Z',
  },
];

export const orderApi = {
  getOrders: async (): Promise<Order[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_ORDERS);
      }, 800); // Simulate network delay
    });
  },
};
