document.getElementById('signupForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const number = document.getElementById('number').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirm-password').value;

  if (password !== confirmPassword) {
    alert("Les mots de passe ne correspondent pas.");
    return;
  }

  localStorage.setItem('userName', name);
  localStorage.setItem('userNumber', number);
  localStorage.setItem('userEmail', email);
  localStorage.setItem('userPassword', password);

  alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
  window.location.href = 'signin.html';
});
