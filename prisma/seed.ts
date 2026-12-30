import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await bcrypt.hash('Admin@1234', 12);
  const userPasswordHash = await bcrypt.hash('User@1234', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Bipin Prajapati',
      email: 'admin@example.com',
      passwordHash: adminPasswordHash,
      role: 'ADMIN',
      status: 'Active',
      settings: {
        create: {
          emailNotifications: true,
          themeMode: 'dark',
          colorPreset: 'default',
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
      passwordHash: userPasswordHash,
      role: 'USER',
      status: 'Active',
      settings: {
        create: {
          emailNotifications: false,
          themeMode: 'light',
          colorPreset: 'default',
        },
      },
    },
  });

  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    await prisma.order.createMany({
      data: [
        {
          customerName: 'Aarav Patel',
          customerEmail: 'aarav@example.com',
          status: 'Completed',
          total: 129.99,
          userId: admin.id,
        },
        {
          customerName: 'Maya Sharma',
          customerEmail: 'maya@example.com',
          status: 'Processing',
          total: 249.5,
          userId: admin.id,
        },
        {
          customerName: 'Liam Johnson',
          customerEmail: 'liam@example.com',
          status: 'Pending',
          total: 79.0,
          userId: admin.id,
        },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
