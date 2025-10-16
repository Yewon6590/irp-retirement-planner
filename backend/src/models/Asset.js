const pool = require('../config/database');

class Asset {
  static async create({ portfolioId, assetType, assetName, currentValue, allocationPercentage }) {
    const result = await pool.query(
      `INSERT INTO assets (portfolio_id, asset_type, asset_name, current_value, allocation_percentage)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [portfolioId, assetType, assetName, currentValue, allocationPercentage]
    );
    return result.rows[0];
  }

  static async findByPortfolioId(portfolioId) {
    const result = await pool.query(
      'SELECT * FROM assets WHERE portfolio_id = $1 ORDER BY current_value DESC',
      [portfolioId]
    );
    return result.rows;
  }

  static async update(assetId, { assetType, assetName, currentValue, allocationPercentage }) {
    const result = await pool.query(
      `UPDATE assets 
       SET asset_type = COALESCE($1, asset_type),
           asset_name = COALESCE($2, asset_name),
           current_value = COALESCE($3, current_value),
           allocation_percentage = COALESCE($4, allocation_percentage),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [assetType, assetName, currentValue, allocationPercentage, assetId]
    );
    return result.rows[0];
  }

  static async delete(assetId) {
    await pool.query('DELETE FROM assets WHERE id = $1', [assetId]);
  }

  static async getAssetAllocation(portfolioId) {
    const result = await pool.query(
      `SELECT asset_type, SUM(current_value) as total_value,
              COUNT(*) as count
       FROM assets
       WHERE portfolio_id = $1
       GROUP BY asset_type
       ORDER BY total_value DESC`,
      [portfolioId]
    );
    return result.rows;
  }
}

module.exports = Asset;
