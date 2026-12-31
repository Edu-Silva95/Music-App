const username = sessionStorage.getItem("username");

if (username) {
  const usernameLabel = document.getElementById("username");
  const greeting = document.getElementById("greeting");

  if (usernameLabel) usernameLabel.textContent = username;
  if (greeting) greeting.textContent = "Boa tarde, " + username;
}

const logoutButton = document.getElementById("logout");

if (logoutButton) {
  logoutButton.addEventListener("click", function () {
    sessionStorage.removeItem("username");
    window.location.href = "index.html";
  });
}

