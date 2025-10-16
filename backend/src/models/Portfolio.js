const pool = require('../config/database');

class Portfolio {
  static async create(userId, name) {
    const result = await pool.query(
      `INSERT INTO portfolios (user_id, name)
       VALUES ($1, $2)
       RETURNING *`,
      [userId, name]
    );
    return result.rows[0];
  }

  static async findByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM portfolios WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  static async findById(portfolioId) {
    const result = await pool.query(
      'SELECT * FROM portfolios WHERE id = $1',
      [portfolioId]
    );
    return result.rows[0];
  }

  static async updateTotalValue(portfolioId, totalValue) {
    const result = await pool.query(
      `UPDATE portfolios 
       SET total_value = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [totalValue, portfolioId]
    );
    return result.rows[0];
  }

  static async delete(portfolioId) {
    await pool.query('DELETE FROM portfolios WHERE id = $1', [portfolioId]);
  }

  static async getWithAssets(portfolioId) {
    const portfolio = await this.findById(portfolioId);
    if (!portfolio) return null;

    const assetsResult = await pool.query(
      'SELECT * FROM assets WHERE portfolio_id = $1 ORDER BY current_value DESC',
      [portfolioId]
    );

    return {
      ...portfolio,
      assets: assetsResult.rows
    };
  }
}

module.exports = Portfolio;
