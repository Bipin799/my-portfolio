// projects-imports
import { prisma } from '../lib/prisma';

export const orderRepository = {
  findAll() {
    return prisma.order.findMany({
      orderBy: { date: 'desc' },
      select: {
        id: true,
        customerName: true,
        customerEmail: true,
        status: true,
        total: true,
        date: true,
      },
    });
  },

  findById(id: string) {
    return prisma.order.findUnique({
      where: { id },
      select: {
        id: true,
        customerName: true,
        customerEmail: true,
        status: true,
        total: true,
        date: true,
      },
    });
  },

  create(data: {
    customerName: string;
    customerEmail: string;
    status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled';
    total: number;
    userId?: string;
  }) {
    return prisma.order.create({
      data: {
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        status: data.status,
        total: data.total,
        ...(data.userId ? { userId: data.userId } : {}),
      },
      select: {
        id: true,
        customerName: true,
        customerEmail: true,
        status: true,
        total: true,
        date: true,
      },
    });
  },

  updateStatus(id: string, status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled') {
    return prisma.order.update({
      where: { id },
      data: { status },
      select: {
        id: true,
        customerName: true,
        customerEmail: true,
        status: true,
        total: true,
        date: true,
      },
    });
  },

  deleteById(id: string) {
    return prisma.order.delete({
      where: { id },
      select: { id: true },
    });
  },
};
