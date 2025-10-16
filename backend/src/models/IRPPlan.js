const pool = require('../config/database');

class IRPPlan {
  static async findAll(filters = {}) {
    let query = 'SELECT * FROM irp_plans WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.riskLevel) {
      query += ` AND risk_level = $${paramCount}`;
      params.push(filters.riskLevel);
      paramCount++;
    }

    if (filters.providerName) {
      query += ` AND provider_name ILIKE $${paramCount}`;
      params.push(`%${filters.providerName}%`);
      paramCount++;
    }

    if (filters.maxFee) {
      query += ` AND management_fee <= $${paramCount}`;
      params.push(filters.maxFee);
      paramCount++;
    }

    query += ' ORDER BY historical_return DESC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query(
      'SELECT * FROM irp_plans WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getRecommendations(riskTolerance, currentAge, retirementAge) {
    const yearsToRetirement = retirementAge - currentAge;
    
    // Map risk tolerance to risk levels
    const riskLevelMap = {
      'conservative': 'low',
      'moderate': 'medium',
      'aggressive': 'high'
    };

    const riskLevel = riskLevelMap[riskTolerance] || 'medium';

    // Adjust risk based on years to retirement
    let adjustedRiskLevels = [riskLevel];
    if (yearsToRetirement > 20) {
      adjustedRiskLevels = ['medium', 'high'];
    } else if (yearsToRetirement < 10) {
      adjustedRiskLevels = ['low', 'medium'];
    }

    const placeholders = adjustedRiskLevels.map((_, i) => `$${i + 1}`).join(',');
    
    const result = await pool.query(
      `SELECT * FROM irp_plans 
       WHERE risk_level IN (${placeholders})
       ORDER BY historical_return DESC, management_fee ASC
       LIMIT 5`,
      adjustedRiskLevels
    );

    return result.rows;
  }

  static async compare(planIds) {
    const placeholders = planIds.map((_, i) => `$${i + 1}`).join(',');
    
    const result = await pool.query(
      `SELECT * FROM irp_plans WHERE id IN (${placeholders})`,
      planIds
    );

    return result.rows;
  }
}

module.exports = IRPPlan;
