const correctEmail = "admin@example.com";
const correctPassword = "12345678";

window.onload = function () {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    showLoggedIn();
  }
};

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (email === correctEmail && password === correctPassword) {
    localStorage.setItem("isLoggedIn", "true");
    showLoggedIn();
  } else {
    error.textContent = "Invalid email or password!";
    error.style.color = "red";
  }
}

function showLoggedIn() {
  document.body.innerHTML = `
    <h1>Welcome Back</h1>
    <p>You are successfully logged in!</p>
    <button onclick="logout()">Logout</button>
  `;
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  location.reload();
}
