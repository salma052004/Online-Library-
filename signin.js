document.getElementById('signinForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const savedEmail = localStorage.getItem('userEmail');
  const savedPassword = localStorage.getItem('userPassword');

  if (email === savedEmail && password === savedPassword) {
    localStorage.setItem('loggedIn', 'true');
    window.location.href = 'index.html';  
  } else {
    alert("Email ou mot de passe incorrect.");
  }
});
