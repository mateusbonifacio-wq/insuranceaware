const { validationResult } = require('express-validator');
const prisma = require('../config/database');

// Get all policies for the authenticated user
const getAllPolicies = async (req, res) => {
  try {
    const policies = await prisma.insurancePolicy.findMany({
      where: { userId: req.user.id },
      orderBy: { expirationDate: 'asc' },
    });

    // Calculate status for each policy
    const policiesWithStatus = policies.map((policy) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const expirationDate = new Date(policy.expirationDate);
      expirationDate.setHours(0, 0, 0, 0);
      
      const daysUntilExpiration = Math.ceil(
        (expirationDate - today) / (1000 * 60 * 60 * 24)
      );

      let status = 'active';
      if (daysUntilExpiration < 0) {
        status = 'expired';
      } else if (daysUntilExpiration <= 30) {
        status = 'near-expiration';
      }

      return {
        ...policy,
        status,
        daysUntilExpiration,
      };
    });

    res.json({ policies: policiesWithStatus });
  } catch (error) {
    console.error('Get policies error:', error);
    res.status(500).json({ error: 'Server error fetching policies' });
  }
};

// Get single policy by ID
const getPolicyById = async (req, res) => {
  try {
    const { id } = req.params;

    const policy = await prisma.insurancePolicy.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!policy) {
      return res.status(404).json({ error: 'Policy not found' });
    }

    // Calculate status
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expirationDate = new Date(policy.expirationDate);
    expirationDate.setHours(0, 0, 0, 0);
    
    const daysUntilExpiration = Math.ceil(
      (expirationDate - today) / (1000 * 60 * 60 * 24)
    );

    let status = 'active';
    if (daysUntilExpiration < 0) {
      status = 'expired';
    } else if (daysUntilExpiration <= 30) {
      status = 'near-expiration';
    }

    res.json({
      ...policy,
      status,
      daysUntilExpiration,
    });
  } catch (error) {
    console.error('Get policy error:', error);
    res.status(500).json({ error: 'Server error fetching policy' });
  }
};

// Create new policy
const createPolicy = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      insuranceType,
      insurerName,
      startDate,
      expirationDate,
      paymentAmount,
      paymentFrequency,
      policyNumber,
    } = req.body;

    const policy = await prisma.insurancePolicy.create({
      data: {
        userId: req.user.id,
        insuranceType,
        insurerName,
        startDate: new Date(startDate),
        expirationDate: new Date(expirationDate),
        paymentAmount: parseFloat(paymentAmount),
        paymentFrequency,
        policyNumber: policyNumber || null,
      },
    });

    res.status(201).json({
      message: 'Policy created successfully',
      policy,
    });
  } catch (error) {
    console.error('Create policy error:', error);
    res.status(500).json({ error: 'Server error creating policy' });
  }
};

// Update policy
const updatePolicy = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const {
      insuranceType,
      insurerName,
      startDate,
      expirationDate,
      paymentAmount,
      paymentFrequency,
      policyNumber,
    } = req.body;

    // Check if policy exists and belongs to user
    const existingPolicy = await prisma.insurancePolicy.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!existingPolicy) {
      return res.status(404).json({ error: 'Policy not found' });
    }

    const policy = await prisma.insurancePolicy.update({
      where: { id },
      data: {
        insuranceType,
        insurerName,
        startDate: new Date(startDate),
        expirationDate: new Date(expirationDate),
        paymentAmount: parseFloat(paymentAmount),
        paymentFrequency,
        policyNumber: policyNumber || null,
      },
    });

    res.json({
      message: 'Policy updated successfully',
      policy,
    });
  } catch (error) {
    console.error('Update policy error:', error);
    res.status(500).json({ error: 'Server error updating policy' });
  }
};

// Delete policy
const deletePolicy = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if policy exists and belongs to user
    const existingPolicy = await prisma.insurancePolicy.findFirst({
      where: {
        id,
        userId: req.user.id,
      },
    });

    if (!existingPolicy) {
      return res.status(404).json({ error: 'Policy not found' });
    }

    await prisma.insurancePolicy.delete({
      where: { id },
    });

    res.json({ message: 'Policy deleted successfully' });
  } catch (error) {
    console.error('Delete policy error:', error);
    res.status(500).json({ error: 'Server error deleting policy' });
  }
};

// Get cost-benefit summary
const getSummary = async (req, res) => {
  try {
    const policies = await prisma.insurancePolicy.findMany({
      where: { userId: req.user.id },
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let totalPaid = 0;
    let totalMonthly = 0;
    let totalAnnual = 0;
    let expiredCount = 0;
    let nearExpirationCount = 0;
    let activeCount = 0;

    policies.forEach((policy) => {
      const expirationDate = new Date(policy.expirationDate);
      expirationDate.setHours(0, 0, 0, 0);
      
      const daysUntilExpiration = Math.ceil(
        (expirationDate - today) / (1000 * 60 * 60 * 24)
      );

      // Calculate total paid (simplified - assumes payment from start date to today)
      const startDate = new Date(policy.startDate);
      const monthsElapsed = Math.max(
        0,
        (today.getFullYear() - startDate.getFullYear()) * 12 +
          (today.getMonth() - startDate.getMonth())
      );

      if (policy.paymentFrequency === 'monthly') {
        totalPaid += policy.paymentAmount * monthsElapsed;
        totalMonthly += policy.paymentAmount;
      } else {
        const yearsElapsed = Math.max(0, Math.floor(monthsElapsed / 12));
        totalPaid += policy.paymentAmount * yearsElapsed;
        totalAnnual += policy.paymentAmount;
      }

      // Count statuses
      if (daysUntilExpiration < 0) {
        expiredCount++;
      } else if (daysUntilExpiration <= 30) {
        nearExpirationCount++;
      } else {
        activeCount++;
      }
    });

    res.json({
      totalPolicies: policies.length,
      totalPaid: Math.round(totalPaid * 100) / 100,
      totalMonthly,
      totalAnnual,
      activeCount,
      nearExpirationCount,
      expiredCount,
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ error: 'Server error fetching summary' });
  }
};

module.exports = {
  getAllPolicies,
  getPolicyById,
  createPolicy,
  updatePolicy,
  deletePolicy,
  getSummary,
};

