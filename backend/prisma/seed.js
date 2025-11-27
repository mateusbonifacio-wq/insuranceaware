const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create a test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      password: hashedPassword,
      name: 'Test User',
    },
  });

  console.log('✅ Created user:', user.email);

  // Create sample insurance policies
  const today = new Date();
  const policies = [
    {
      userId: user.id,
      insuranceType: 'car',
      insurerName: 'Geico',
      startDate: new Date(today.getFullYear(), today.getMonth() - 6, 1),
      expirationDate: new Date(today.getFullYear() + 1, today.getMonth() - 6, 1),
      paymentAmount: 120.50,
      paymentFrequency: 'monthly',
      policyNumber: 'GC-123456',
    },
    {
      userId: user.id,
      insuranceType: 'home',
      insurerName: 'State Farm',
      startDate: new Date(today.getFullYear() - 1, today.getMonth(), 15),
      expirationDate: new Date(today.getFullYear(), today.getMonth() + 20, 15),
      paymentAmount: 850.00,
      paymentFrequency: 'annual',
      policyNumber: 'SF-789012',
    },
    {
      userId: user.id,
      insuranceType: 'life',
      insurerName: 'Northwestern Mutual',
      startDate: new Date(today.getFullYear() - 2, 0, 1),
      expirationDate: new Date(today.getFullYear(), today.getMonth() + 25, 1),
      paymentAmount: 150.00,
      paymentFrequency: 'monthly',
      policyNumber: 'NM-345678',
    },
    {
      userId: user.id,
      insuranceType: 'health',
      insurerName: 'Blue Cross Blue Shield',
      startDate: new Date(today.getFullYear(), today.getMonth() - 3, 1),
      expirationDate: new Date(today.getFullYear(), today.getMonth() + 20, 1),
      paymentAmount: 450.00,
      paymentFrequency: 'monthly',
      policyNumber: 'BC-901234',
    },
    {
      userId: user.id,
      insuranceType: 'car',
      insurerName: 'Progressive',
      startDate: new Date(today.getFullYear() - 1, today.getMonth() - 1, 1),
      expirationDate: new Date(today.getFullYear(), today.getMonth() - 2, 1), // Expired
      paymentAmount: 95.00,
      paymentFrequency: 'monthly',
      policyNumber: 'PR-567890',
    },
  ];

  for (const policy of policies) {
    const created = await prisma.insurancePolicy.create({
      data: policy,
    });
    console.log(`✅ Created policy: ${created.insurerName} - ${created.insuranceType}`);
  }

  console.log('🎉 Seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

