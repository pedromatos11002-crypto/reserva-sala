const loginForm = document.getElementById("loginForm");
const mensagemLogin = document.getElementById("mensagemLogin");

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (email === "admin@senac.com" && senha === "1234") {
    mensagemLogin.textContent = "Login realizado com sucesso!";
    setTimeout(() => {
      window.location.href = "professor.html";
    }, 800);
  } else {
    mensagemLogin.textContent = "E-mail ou senha inválidos.";
    mensagemLogin.style.color = "red";
  }
});