const cron = require('node-cron');
const prisma = require('../config/database');

// This is a placeholder for actual notification sending
// In production, you would integrate with email service (SendGrid, AWS SES, etc.)
// or push notification service (Firebase Cloud Messaging, etc.)
const sendNotification = async (user, policy) => {
  const daysUntilExpiration = Math.ceil(
    (new Date(policy.expirationDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  console.log(`
    📧 Notification for ${user.email}:
    Policy: ${policy.insurerName} - ${policy.insuranceType}
    Expires in: ${daysUntilExpiration} days
    Policy Number: ${policy.policyNumber || 'N/A'}
  `);

  // TODO: Implement actual email/push notification here
  // Example:
  // await emailService.send({
  //   to: user.email,
  //   subject: `Insurance Expiring Soon: ${policy.insurerName}`,
  //   body: `Your ${policy.insuranceType} insurance from ${policy.insurerName} expires in ${daysUntilExpiration} days.`
  // });
};

// Check for policies expiring soon and send notifications
const checkExpiringPolicies = async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check policies expiring in 30, 14, 7, and 1 days
    const notificationDays = [30, 14, 7, 1];
    
    for (const days of notificationDays) {
      const targetDate = new Date(today);
      targetDate.setDate(today.getDate() + days);
      
      const policies = await prisma.insurancePolicy.findMany({
        where: {
          expirationDate: {
            gte: new Date(targetDate.setHours(0, 0, 0, 0)),
            lt: new Date(targetDate.setHours(23, 59, 59, 999)),
          },
        },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true,
            },
          },
        },
      });

      for (const policy of policies) {
        await sendNotification(policy.user, policy);
      }
    }
  } catch (error) {
    console.error('Error checking expiring policies:', error);
  }
};

// Run notification check daily at 9 AM
const startNotificationService = () => {
  // Run every day at 9:00 AM
  cron.schedule('0 9 * * *', () => {
    console.log('🔔 Running daily notification check...');
    checkExpiringPolicies();
  });

  console.log('✅ Notification service started (runs daily at 9:00 AM)');
};

module.exports = {
  startNotificationService,
  checkExpiringPolicies,
};

