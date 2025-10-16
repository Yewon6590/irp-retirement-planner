document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const dateOfBirth = document.getElementById('dateOfBirth').value;
  
  hideError('errorMessage');
  
  // Validate passwords match
  if (password !== confirmPassword) {
    showError('errorMessage', '비밀번호가 일치하지 않습니다');
    return;
  }
  
  // Validate password length
  if (password.length < 6) {
    showError('errorMessage', '비밀번호는 최소 6자 이상이어야 합니다');
    return;
  }
  
  try {
    const response = await api.post('/api/auth/register', {
      firstName,
      lastName,
      email,
      password,
      dateOfBirth
    });
    
    if (response.success) {
      // Redirect to dashboard
      window.location.href = '/dashboard';
    }
  } catch (error) {
    showError('errorMessage', error.message || '회원가입에 실패했습니다');
  }
});
