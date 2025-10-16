const Portfolio = require('../models/Portfolio');
const Asset = require('../models/Asset');

exports.createPortfolio = async (req, res, next) => {
  try {
    const { name } = req.body;
    const portfolio = await Portfolio.create(req.userId, name);

    res.status(201).json({
      success: true,
      message: 'Portfolio created successfully',
      data: { portfolio }
    });
  } catch (error) {
    next(error);
  }
};

exports.getPortfolios = async (req, res, next) => {
  try {
    const portfolios = await Portfolio.findByUserId(req.userId);

    res.json({
      success: true,
      data: { portfolios }
    });
  } catch (error) {
    next(error);
  }
};

exports.getPortfolio = async (req, res, next) => {
  try {
    const { id } = req.params;
    const portfolio = await Portfolio.getWithAssets(id);

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    // Verify ownership
    if (portfolio.user_id !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    res.json({
      success: true,
      data: { portfolio }
    });
  } catch (error) {
    next(error);
  }
};

exports.addAsset = async (req, res, next) => {
  try {
    const { portfolioId } = req.params;
    const { assetType, assetName, currentValue, allocationPercentage } = req.body;

    // Verify portfolio ownership
    const portfolio = await Portfolio.findById(portfolioId);
    if (!portfolio || portfolio.user_id !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const asset = await Asset.create({
      portfolioId,
      assetType,
      assetName,
      currentValue,
      allocationPercentage
    });

    // Update portfolio total value
    const assets = await Asset.findByPortfolioId(portfolioId);
    const totalValue = assets.reduce((sum, a) => sum + parseFloat(a.current_value), 0);
    await Portfolio.updateTotalValue(portfolioId, totalValue);

    res.status(201).json({
      success: true,
      message: 'Asset added successfully',
      data: { asset }
    });
  } catch (error) {
    next(error);
  }
};

exports.getAssetAllocation = async (req, res, next) => {
  try {
    const { portfolioId } = req.params;

    // Verify portfolio ownership
    const portfolio = await Portfolio.findById(portfolioId);
    if (!portfolio || portfolio.user_id !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const allocation = await Asset.getAssetAllocation(portfolioId);

    res.json({
      success: true,
      data: { allocation }
    });
  } catch (error) {
    next(error);
  }
};

exports.deletePortfolio = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verify portfolio ownership
    const portfolio = await Portfolio.findById(id);
    if (!portfolio || portfolio.user_id !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    await Portfolio.delete(id);

    res.json({
      success: true,
      message: 'Portfolio deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
