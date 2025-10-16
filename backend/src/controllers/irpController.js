const IRPPlan = require('../models/IRPPlan');
const pool = require('../config/database');

exports.getAllPlans = async (req, res, next) => {
  try {
    const { riskLevel, providerName, maxFee } = req.query;
    
    const plans = await IRPPlan.findAll({
      riskLevel,
      providerName,
      maxFee: maxFee ? parseFloat(maxFee) : null
    });

    res.json({
      success: true,
      data: { plans, count: plans.length }
    });
  } catch (error) {
    next(error);
  }
};

exports.getPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plan = await IRPPlan.findById(id);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'IRP plan not found'
      });
    }

    res.json({
      success: true,
      data: { plan }
    });
  } catch (error) {
    next(error);
  }
};

exports.getRecommendations = async (req, res, next) => {
  try {
    const { riskTolerance, currentAge, retirementAge } = req.query;

    if (!riskTolerance || !currentAge || !retirementAge) {
      return res.status(400).json({
        success: false,
        message: 'Missing required parameters: riskTolerance, currentAge, retirementAge'
      });
    }

    const recommendations = await IRPPlan.getRecommendations(
      riskTolerance,
      parseInt(currentAge),
      parseInt(retirementAge)
    );

    res.json({
      success: true,
      data: { recommendations }
    });
  } catch (error) {
    next(error);
  }
};

exports.comparePlans = async (req, res, next) => {
  try {
    const { planIds } = req.body;

    if (!planIds || !Array.isArray(planIds) || planIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'planIds array is required'
      });
    }

    const plans = await IRPPlan.compare(planIds);

    res.json({
      success: true,
      data: { plans }
    });
  } catch (error) {
    next(error);
  }
};

exports.simulate = async (req, res, next) => {
  try {
    const {
      currentAge,
      retirementAge,
      currentSavings,
      monthlyContribution,
      expectedReturn,
      desiredMonthlyIncome
    } = req.body;

    // Validate inputs
    if (!currentAge || !retirementAge || !monthlyContribution || !expectedReturn) {
      return res.status(400).json({
        success: false,
        message: 'Missing required parameters'
      });
    }

    const yearsToRetirement = retirementAge - currentAge;
    const monthsToRetirement = yearsToRetirement * 12;
    const monthlyRate = expectedReturn / 100 / 12;

    // Calculate future value using compound interest formula
    const currentSavingsFV = (currentSavings || 0) * Math.pow(1 + monthlyRate, monthsToRetirement);
    
    // Future value of monthly contributions (annuity)
    const contributionsFV = monthlyContribution * 
      ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);

    const totalRetirementValue = currentSavingsFV + contributionsFV;

    // Calculate sustainable monthly withdrawal (4% rule adjusted)
    const sustainableMonthlyWithdrawal = (totalRetirementValue * 0.04) / 12;

    // Save simulation
    if (req.userId) {
      await pool.query(
        `INSERT INTO retirement_simulations 
         (user_id, simulation_name, monthly_contribution, years_to_retirement, expected_return, projected_value)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          req.userId,
          `Simulation ${new Date().toISOString()}`,
          monthlyContribution,
          yearsToRetirement,
          expectedReturn,
          totalRetirementValue
        ]
      );
    }

    res.json({
      success: true,
      data: {
        inputs: {
          currentAge,
          retirementAge,
          yearsToRetirement,
          currentSavings: currentSavings || 0,
          monthlyContribution,
          expectedReturn
        },
        results: {
          totalRetirementValue: Math.round(totalRetirementValue),
          sustainableMonthlyWithdrawal: Math.round(sustainableMonthlyWithdrawal),
          meetsGoal: desiredMonthlyIncome ? 
            sustainableMonthlyWithdrawal >= desiredMonthlyIncome : null,
          shortfall: desiredMonthlyIncome ? 
            Math.max(0, desiredMonthlyIncome - sustainableMonthlyWithdrawal) : null
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
