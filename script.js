const botao = document.getElementById("btnLogin");

botao.addEventListener("click", function () {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  const mensagem = document.getElementById("mensagem");

  if (usuario === "admin" && senha === "1234") {
    mensagem.textContent = "Login bem-sucedido!";
    mensagem.style.color = "green";
  } else if (usuario === "admin") {
    mensagem.textContent = "Senha incorreta!";
    mensagem.style.color = "orange";
  } else {
    mensagem.textContent = "Usuário não encontrado!";
    mensagem.style.color = "red";
  }
});
