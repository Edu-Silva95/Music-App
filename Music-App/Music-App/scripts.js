const loginForm = document.getElementById("loginForm");
const loginFeedback = document.getElementById("loginFeedback");
let musicList = [];


if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user") || "null");
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    if (!user || user.username !== username || user.password !== password) {
      loginFeedback.textContent = "Invalid username or password.";
      return;
    }

    localStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";
  });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const email = document.getElementById("email").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const existingUser = JSON.parse(localStorage.getItem("user") || "null");

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (existingUser && existingUser.username === username) {
      alert("Username already exists!");
      return;
    }

    if (existingUser && existingUser.email === email) {
      alert("Email already exists!");
      return;
    }

    const user = {
      username: username,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
    };

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";
  });
}

const logoutButton = document.getElementById("logout");

if (logoutButton) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }

  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
  });
}
