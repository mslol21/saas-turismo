import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  try {
    const userCount = await prisma.user.count();
    const users = await prisma.user.findMany({
      take: 5,
      select: { email: true, role: true, createdAt: true }
    });
    console.log(`Total users: ${userCount}`);
    console.log('Recent users:', users);
  } catch (error) {
    console.error('Database check failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
