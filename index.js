const welcomeView = document.getElementById("welcomeView");
const loginView = document.getElementById("loginView");
const registerView = document.getElementById("registerView");

const showLogin = document.getElementById("showLogin");
const showRegister = document.getElementById("showRegister");

// Change authentication view

function changeView(view) {
  welcomeView.hidden = true;
  loginView.hidden = true;
  registerView.hidden = true;

  view.hidden = false;
}

// Show login form

showLogin.addEventListener("click", () => {
  changeView(loginView);
});

// Show register form

showRegister.addEventListener("click", () => {
  changeView(registerView);
});

// Return to welcome view

document.querySelectorAll(".backButton").forEach((button) => {
  button.addEventListener("click", () => {
    changeView(welcomeView);
  });
});

// Infinite album animation, duplicating

document.querySelectorAll(".album-track").forEach((track) => {
  const images = Array.from(track.children);

  images.forEach((image) => {
    track.appendChild(image.cloneNode(true));
  });
});