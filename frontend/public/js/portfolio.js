document.addEventListener('DOMContentLoaded', () => {
  loadPortfolios();
});

async function loadPortfolios() {
  const portfoliosList = document.getElementById('portfoliosList');
  portfoliosList.innerHTML = '<div class="loading">로딩 중...</div>';
  
  try {
    const response = await api.get('/api/portfolios');
    const portfolios = response.data.portfolios;
    
    if (portfolios.length === 0) {
      portfoliosList.innerHTML = `
        <div class="empty-state">
          <p>아직 포트폴리오가 없습니다</p>
          <button class="btn btn-primary" onclick="showCreatePortfolioModal()">
            첫 포트폴리오 만들기
          </button>
        </div>
      `;
      return;
    }
    
    renderPortfolios(portfolios);
  } catch (error) {
    portfoliosList.innerHTML = '<div class="error-state">포트폴리오를 불러오는데 실패했습니다</div>';
    console.error('Failed to load portfolios:', error);
  }
}

function renderPortfolios(portfolios) {
  const portfoliosList = document.getElementById('portfoliosList');
  
  const html = portfolios.map(portfolio => `
    <div class="portfolio-card">
      <div class="portfolio-header">
        <h3>${portfolio.name}</h3>
        <button class="btn-icon" onclick="deletePortfolio(${portfolio.id})">🗑️</button>
      </div>
      
      <div class="portfolio-value">
        <span class="value-label">총 가치</span>
        <span class="value-amount">${formatCurrency(portfolio.total_value || 0)}</span>
      </div>
      
      <div class="portfolio-meta">
        <span>생성일: ${new Date(portfolio.created_at).toLocaleDateString('ko-KR')}</span>
      </div>
      
      <div class="portfolio-actions">
        <button class="btn btn-outline btn-sm" onclick="viewPortfolio(${portfolio.id})">
          상세보기
        </button>
        <button class="btn btn-primary btn-sm" onclick="addAsset(${portfolio.id})">
          자산 추가
        </button>
      </div>
    </div>
  `).join('');
  
  portfoliosList.innerHTML = html;
}

function showCreatePortfolioModal() {
  document.getElementById('createPortfolioModal').style.display = 'flex';
}

function hideCreatePortfolioModal() {
  document.getElementById('createPortfolioModal').style.display = 'none';
  document.getElementById('createPortfolioForm').reset();
}

document.getElementById('createPortfolioForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const name = document.getElementById('portfolioName').value;
  
  try {
    await api.post('/api/portfolios', { name });
    hideCreatePortfolioModal();
    loadPortfolios();
  } catch (error) {
    alert('포트폴리오 생성에 실패했습니다: ' + error.message);
  }
});

async function deletePortfolio(portfolioId) {
  if (!confirm('정말로 이 포트폴리오를 삭제하시겠습니까?')) {
    return;
  }
  
  try {
    await api.delete(`/api/portfolios/${portfolioId}`);
    loadPortfolios();
  } catch (error) {
    alert('포트폴리오 삭제에 실패했습니다: ' + error.message);
  }
}

function viewPortfolio(portfolioId) {
  // TODO: Implement portfolio detail view
  alert('포트폴리오 상세보기 기능은 곧 제공될 예정입니다');
}

function addAsset(portfolioId) {
  // TODO: Implement add asset modal
  alert('자산 추가 기능은 곧 제공될 예정입니다');
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('createPortfolioModal');
  if (event.target === modal) {
    hideCreatePortfolioModal();
  }
}
