document.addEventListener("DOMContentLoaded", function () {
  const formProfessor = document.getElementById("formProfessor");
  const mensagemProfessor = document.getElementById("mensagemProfessor");
  const listaProfessores = document.getElementById("listaProfessores");

  function carregarProfessores() {
    const professores = JSON.parse(localStorage.getItem("professores")) || [];

    if (!listaProfessores) return;

    if (professores.length === 0) {
      listaProfessores.innerHTML = "<p>Nenhum professor cadastrado ainda.</p>";
      return;
    }

    let html = "";

    professores.forEach((professor) => {
      html += `
        <div class="card-sistema">
          <p><strong>Nome:</strong> ${professor.nome}</p>
          <p><strong>Celular:</strong> ${professor.celular}</p>
          <p><strong>E-mail:</strong> ${professor.email}</p>
          <p><strong>RG:</strong> ${professor.rg}</p>
          <p><strong>CPF:</strong> ${professor.cpf}</p>
        </div>
      `;
    });

    listaProfessores.innerHTML = html;
  }

  if (formProfessor) {
    formProfessor.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nomeProfessor").value.trim();
      const celular = document.getElementById("celularProfessor").value.trim();
      const email = document.getElementById("emailProfessor").value.trim();
      const rg = document.getElementById("rgProfessor").value.trim();
      const cpf = document.getElementById("cpfProfessor").value.trim();

      if (!nome || !celular || !email || !rg || !cpf) {
        mensagemProfessor.textContent = "Preencha todos os campos.";
        mensagemProfessor.style.color = "red";
        return;
      }

      const novoProfessor = {
        nome: nome,
        celular: celular,
        email: email,
        rg: rg,
        cpf: cpf
      };

      const professores = JSON.parse(localStorage.getItem("professores")) || [];
      professores.push(novoProfessor);

      localStorage.setItem("professores", JSON.stringify(professores));

      mensagemProfessor.textContent = "Professor cadastrado com sucesso!";
      mensagemProfessor.style.color = "green";

      formProfessor.reset();
      carregarProfessores();
    });
  }

  carregarProfessores();
});