let retirementChart = null;

document.getElementById('simulatorForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {
    currentAge: parseInt(document.getElementById('currentAge').value),
    retirementAge: parseInt(document.getElementById('retirementAge').value),
    currentSavings: parseFloat(document.getElementById('currentSavings').value),
    monthlyContribution: parseFloat(document.getElementById('monthlyContribution').value),
    expectedReturn: parseFloat(document.getElementById('expectedReturn').value),
    desiredMonthlyIncome: parseFloat(document.getElementById('desiredMonthlyIncome').value)
  };
  
  // Validate
  if (formData.retirementAge <= formData.currentAge) {
    alert('은퇴 희망 나이는 현재 나이보다 커야 합니다');
    return;
  }
  
  try {
    const response = await api.post('/api/irp/simulate', formData);
    
    if (response.success) {
      displayResults(response.data);
    }
  } catch (error) {
    alert('시뮬레이션에 실패했습니다: ' + error.message);
  }
});

function displayResults(data) {
  const resultsDiv = document.getElementById('simulatorResults');
  resultsDiv.style.display = 'block';
  
  // Update result values
  document.getElementById('totalRetirementValue').textContent = 
    formatCurrency(data.results.totalRetirementValue);
  
  document.getElementById('monthlyWithdrawal').textContent = 
    formatCurrency(data.results.sustainableMonthlyWithdrawal);
  
  // Goal status
  const goalStatusEl = document.getElementById('goalStatus');
  if (data.results.meetsGoal !== null) {
    if (data.results.meetsGoal) {
      goalStatusEl.textContent = '✅ 달성';
      goalStatusEl.style.color = '#10b981';
      document.getElementById('shortfallMessage').style.display = 'none';
    } else {
      goalStatusEl.textContent = '❌ 미달성';
      goalStatusEl.style.color = '#ef4444';
      
      // Show shortfall message
      const shortfallMsg = document.getElementById('shortfallMessage');
      const shortfallAmount = document.getElementById('shortfallAmount');
      shortfallAmount.textContent = formatCurrency(data.results.shortfall);
      shortfallMsg.style.display = 'block';
    }
  } else {
    goalStatusEl.textContent = '-';
    goalStatusEl.style.color = '#6b7280';
  }
  
  // Render chart
  renderRetirementChart(data);
  
  // Scroll to results
  resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderRetirementChart(data) {
  const ctx = document.getElementById('retirementChart');
  
  if (retirementChart) {
    retirementChart.destroy();
  }
  
  const yearsToRetirement = data.inputs.yearsToRetirement;
  const years = [];
  const values = [];
  
  // Calculate values for each year
  const monthlyRate = data.inputs.expectedReturn / 100 / 12;
  let currentValue = data.inputs.currentSavings;
  
  for (let year = 0; year <= yearsToRetirement; year++) {
    years.push(data.inputs.currentAge + year);
    values.push(currentValue);
    
    // Add contributions for the year
    for (let month = 0; month < 12; month++) {
      currentValue = currentValue * (1 + monthlyRate) + data.inputs.monthlyContribution;
    }
  }
  
  retirementChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        label: '예상 자산',
        data: values,
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return '자산: ' + formatCurrency(context.parsed.y);
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return formatCurrency(value);
            }
          }
        },
        x: {
          title: {
            display: true,
            text: '나이'
          }
        }
      }
    }
  });
}
