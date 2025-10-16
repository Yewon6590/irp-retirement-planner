let assetChart = null;

document.addEventListener('DOMContentLoaded', async () => {
  await loadDashboardData();
});

async function loadDashboardData() {
  try {
    // Load portfolios
    const portfoliosResponse = await api.get('/api/portfolios');
    const portfolios = portfoliosResponse.data.portfolios;
    
    // Update summary cards
    document.getElementById('portfolioCount').textContent = portfolios.length;
    
    // Calculate total assets
    const totalAssets = portfolios.reduce((sum, p) => sum + parseFloat(p.total_value || 0), 0);
    document.getElementById('totalAssets').textContent = formatCurrency(totalAssets);
    
    // Load asset allocation for first portfolio
    if (portfolios.length > 0) {
      await loadAssetAllocation(portfolios[0].id);
    } else {
      showEmptyAssetChart();
    }
    
    // Calculate years to retirement (placeholder - would need user profile)
    document.getElementById('yearsToRetirement').textContent = '30년';
    
  } catch (error) {
    console.error('Failed to load dashboard data:', error);
  }
}

async function loadAssetAllocation(portfolioId) {
  try {
    const response = await api.get(`/api/portfolios/${portfolioId}/allocation`);
    const allocation = response.data.allocation;
    
    if (allocation.length > 0) {
      renderAssetChart(allocation);
    } else {
      showEmptyAssetChart();
    }
  } catch (error) {
    console.error('Failed to load asset allocation:', error);
    showEmptyAssetChart();
  }
}

function renderAssetChart(allocation) {
  const ctx = document.getElementById('assetAllocationChart');
  
  if (assetChart) {
    assetChart.destroy();
  }
  
  const labels = allocation.map(a => a.asset_type);
  const data = allocation.map(a => parseFloat(a.total_value));
  
  assetChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          '#667eea',
          '#764ba2',
          '#f093fb',
          '#4facfe',
          '#43e97b',
          '#fa709a'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 15,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = formatCurrency(context.parsed);
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${label}: ${value} (${percentage}%)`;
            }
          }
        }
      }
    }
  });
}

function showEmptyAssetChart() {
  const ctx = document.getElementById('assetAllocationChart');
  
  if (assetChart) {
    assetChart.destroy();
  }
  
  assetChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['자산 없음'],
      datasets: [{
        data: [1],
        backgroundColor: ['#e0e0e0'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: false
        }
      }
    }
  });
}
