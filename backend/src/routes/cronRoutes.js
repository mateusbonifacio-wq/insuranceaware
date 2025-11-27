const express = require('express');
const { checkExpiringPolicies } = require('../services/notificationService');

const router = express.Router();

// Endpoint para Vercel Cron Jobs
router.get('/notifications', async (req, res) => {
  try {
    // Vercel Cron Jobs envia um header Authorization com Bearer token
    // Você pode configurar CRON_SECRET nas variáveis de ambiente do Vercel
    const authHeader = req.headers['authorization'];
    const cronSecret = process.env.CRON_SECRET;
    
    // Se CRON_SECRET estiver configurado, validar
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    console.log('Running scheduled notification check...');
    await checkExpiringPolicies();
    res.json({ 
      message: 'Notification check completed',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Cron job error:', error);
    res.status(500).json({ error: 'Failed to run notification check' });
  }
});

module.exports = router;

