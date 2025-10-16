document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  hideError('errorMessage');
  
  try {
    const response = await api.post('/api/auth/login', {
      email,
      password
    });
    
    if (response.success) {
      // Redirect to dashboard
      window.location.href = '/dashboard';
    }
  } catch (error) {
    showError('errorMessage', error.message || '로그인에 실패했습니다');
  }
});
