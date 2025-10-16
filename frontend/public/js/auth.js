// Check authentication status on page load
document.addEventListener('DOMContentLoaded', async () => {
  await checkAuth();
});

async function checkAuth() {
  try {
    const response = await api.get('/api/auth/me');
    
    if (response.success) {
      // User is authenticated
      updateUIForAuthenticatedUser(response.data.user);
    }
  } catch (error) {
    // User is not authenticated
    updateUIForGuestUser();
  }
}

function updateUIForAuthenticatedUser(user) {
  // Show auth-only elements
  document.querySelectorAll('.auth-only').forEach(el => {
    el.style.display = '';
  });
  
  // Hide guest-only elements
  document.querySelectorAll('.guest-only').forEach(el => {
    el.style.display = 'none';
  });
  
  // Update user email
  const userEmailEl = document.getElementById('userEmail');
  if (userEmailEl) {
    userEmailEl.textContent = user.email;
  }
}

function updateUIForGuestUser() {
  // Hide auth-only elements
  document.querySelectorAll('.auth-only').forEach(el => {
    el.style.display = 'none';
  });
  
  // Show guest-only elements
  document.querySelectorAll('.guest-only').forEach(el => {
    el.style.display = '';
  });
}

async function handleLogout() {
  try {
    await api.post('/api/auth/logout');
    window.location.href = '/';
  } catch (error) {
    console.error('Logout failed:', error);
    alert('로그아웃에 실패했습니다');
  }
}

// Protect pages that require authentication
function requireAuth() {
  checkAuth().then(() => {
    // If checkAuth doesn't throw, user is authenticated
  }).catch(() => {
    // User is not authenticated, redirect to login
    window.location.href = '/login';
  });
}
