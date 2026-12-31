const landing = document.getElementById("landing");
const login = document.getElementById("login");
const signup = document.getElementById("signup");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const loginMessage = document.getElementById("loginMessage");
const signupMessage = document.getElementById("signupMessage");

const mosaic = document.getElementById("mosaic");

if (
  landing &&
  login &&
  signup &&
  loginForm &&
  signupForm &&
  loginMessage &&
  signupMessage
) {
  function showView(view) {
    landing.classList.add("hidden");
    login.classList.add("hidden");
    signup.classList.add("hidden");

    view.classList.remove("hidden");

    loginMessage.textContent = "";
    signupMessage.textContent = "";
  }

  const goLogin = document.getElementById("goLogin");
  const goSignup = document.getElementById("goSignup");
  const loginToSignup = document.getElementById("loginToSignup");
  const signupToLogin = document.getElementById("signupToLogin");
  const logo = document.querySelector(".logo");

  if (goLogin)
    goLogin.addEventListener("click", function () {
      showView(login);
    });

  if (goSignup)
    goSignup.addEventListener("click", function () {
      showView(signup);
    });

  if (loginToSignup)
    loginToSignup.addEventListener("click", function () {
      showView(signup);
    });

  if (signupToLogin)
    signupToLogin.addEventListener("click", function () {
      showView(login);
    });

  if (logo)
    logo.addEventListener("click", function () {
      showView(landing);
    });

  const guestButtons = document.querySelectorAll(".guest");

  guestButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      sessionStorage.setItem("username", "Convidado");
      alert("Bem-vindo(a)! Estás a entrar como convidado.");
      window.location.href = "homepage.html";
    });
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fd = new FormData(loginForm);
    const email = fd.get("email");
    const password = fd.get("password");

    loginMessage.classList.remove("success");

    if (email === "" || password === "") {
      loginMessage.textContent = "Preenche o email e a palavra-passe.";
      return;
    }

    loginMessage.classList.add("success");
    loginMessage.textContent = "Bem-vindo(a) de volta!";
    const accounts = JSON.parse(localStorage.getItem("accounts") || "{}");
    const username =
      accounts[email] || (email.includes("@") ? email.split("@")[0] : email);
    sessionStorage.setItem("username", username);
    loginForm.reset();
    window.location.href = "homepage.html";
  });

  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fd = new FormData(signupForm);
    const name = fd.get("name");
    const email = fd.get("email");
    const password = fd.get("password");

    signupMessage.classList.remove("success");

    if (name === "" || email === "" || password === "") {
      signupMessage.textContent = "Preenche todos os campos.";
      return;
    }

    if (password.length < 8) {
      signupMessage.textContent =
        "A palavra-passe precisa de pelo menos 8 caracteres.";
      return;
    }

    signupMessage.classList.add("success");
    signupMessage.textContent = "Conta criada! Olá, " + name + ".";
    sessionStorage.setItem("username", name);
    const accounts = JSON.parse(localStorage.getItem("accounts") || "{}");
    accounts[email] = name;
    localStorage.setItem("accounts", JSON.stringify(accounts));
    signupForm.reset();
    window.location.href = "homepage.html";
  });
}

const covers = [
  "linear-gradient(#586054, #96a08c)",
  "linear-gradient(#464050, #be78a0)",
  "linear-gradient(#3c4648, #d2be96)",
  "linear-gradient(#282c2a, #78827d)",
  "linear-gradient(#5a5046, #c8aa8c)",
];

if (mosaic) {
  for (let c = 0; c < 3; c++) {
    const column = document.createElement("div");
    column.classList.add("column");

    for (let i = 0; i < covers.length * 2; i++) {
      const cover = document.createElement("div");
      cover.classList.add("cover");
      cover.style.backgroundImage = covers[(i + c) % covers.length];
      column.appendChild(cover);
    }

    mosaic.appendChild(column);
  }
}
