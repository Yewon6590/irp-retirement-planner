document.addEventListener('DOMContentLoaded', () => {
  loadPlans();
});

async function loadPlans(filters = {}) {
  const plansList = document.getElementById('plansList');
  plansList.innerHTML = '<div class="loading">로딩 중...</div>';
  
  try {
    // Build query string
    const params = new URLSearchParams();
    if (filters.riskLevel) params.append('riskLevel', filters.riskLevel);
    if (filters.providerName) params.append('providerName', filters.providerName);
    if (filters.maxFee) params.append('maxFee', filters.maxFee);
    
    const queryString = params.toString();
    const endpoint = `/api/irp/plans${queryString ? '?' + queryString : ''}`;
    
    const response = await api.get(endpoint);
    const plans = response.data.plans;
    
    if (plans.length === 0) {
      plansList.innerHTML = '<div class="empty-state">검색 결과가 없습니다</div>';
      return;
    }
    
    renderPlans(plans);
  } catch (error) {
    plansList.innerHTML = '<div class="error-state">플랜을 불러오는데 실패했습니다</div>';
    console.error('Failed to load plans:', error);
  }
}

function renderPlans(plans) {
  const plansList = document.getElementById('plansList');
  
  const html = plans.map(plan => `
    <div class="plan-card">
      <div class="plan-header">
        <h3>${plan.plan_name}</h3>
        <span class="plan-provider">${plan.provider_name}</span>
      </div>
      
      <div class="plan-details">
        <div class="plan-detail-item">
          <span class="detail-label">플랜 유형</span>
          <span class="detail-value">${plan.plan_type || '-'}</span>
        </div>
        
        <div class="plan-detail-item">
          <span class="detail-label">위험 수준</span>
          <span class="detail-value risk-${plan.risk_level}">${getRiskLevelText(plan.risk_level)}</span>
        </div>
        
        <div class="plan-detail-item">
          <span class="detail-label">관리 수수료</span>
          <span class="detail-value">${plan.management_fee}%</span>
        </div>
        
        <div class="plan-detail-item">
          <span class="detail-label">과거 수익률</span>
          <span class="detail-value highlight">${plan.historical_return}%</span>
        </div>
        
        <div class="plan-detail-item">
          <span class="detail-label">최소 납입액</span>
          <span class="detail-value">${formatCurrency(plan.min_contribution)}</span>
        </div>
        
        <div class="plan-detail-item">
          <span class="detail-label">최대 납입액</span>
          <span class="detail-value">${formatCurrency(plan.max_contribution)}</span>
        </div>
      </div>
      
      ${plan.description ? `<p class="plan-description">${plan.description}</p>` : ''}
      
      <div class="plan-actions">
        <button class="btn btn-outline btn-sm" onclick="viewPlanDetails(${plan.id})">상세보기</button>
        <button class="btn btn-primary btn-sm" onclick="selectPlan(${plan.id})">선택하기</button>
      </div>
    </div>
  `).join('');
  
  plansList.innerHTML = html;
}

function getRiskLevelText(level) {
  const map = {
    'low': '낮음',
    'medium': '중간',
    'high': '높음'
  };
  return map[level] || level;
}

function applyFilters() {
  const filters = {
    riskLevel: document.getElementById('riskLevel').value,
    providerName: document.getElementById('providerName').value,
    maxFee: document.getElementById('maxFee').value
  };
  
  loadPlans(filters);
}

function resetFilters() {
  document.getElementById('riskLevel').value = '';
  document.getElementById('providerName').value = '';
  document.getElementById('maxFee').value = '';
  
  loadPlans();
}

function viewPlanDetails(planId) {
  // TODO: Implement plan details modal or page
  alert('플랜 상세보기 기능은 곧 제공될 예정입니다');
}

function selectPlan(planId) {
  // TODO: Implement plan selection
  alert('플랜 선택 기능은 곧 제공될 예정입니다');
}
