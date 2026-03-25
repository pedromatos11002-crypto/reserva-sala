document.addEventListener("DOMContentLoaded", function () {
  const formSala = document.getElementById("formSala");
  const professorSala = document.getElementById("professorSala");
  const mensagemSala = document.getElementById("mensagemSala");
  const listaSalas = document.getElementById("listaSalas");

  function carregarProfessoresNoSelect() {
    const professores = JSON.parse(localStorage.getItem("professores")) || [];

    if (!professorSala) return;

    professorSala.innerHTML = '<option value="">Selecione um professor</option>';

    if (professores.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Nenhum professor cadastrado";
      professorSala.appendChild(option);
      return;
    }

    professores.forEach((professor) => {
      const option = document.createElement("option");
      option.value = professor.nome;
      option.textContent = professor.nome;
      professorSala.appendChild(option);
    });
  }

  function carregarSalas() {
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    if (!listaSalas) return;

    if (salas.length === 0) {
      listaSalas.innerHTML = "<p>Nenhuma sala cadastrada ainda.</p>";
      return;
    }

    let html = "";

    salas.forEach((sala) => {
      html += `
        <div class="card-sistema">
          <p><strong>Sala:</strong> ${sala.numeroSala}</p>
          <p><strong>Andar:</strong> ${sala.andar}</p>
          <p><strong>Turma:</strong> ${sala.numeroTurma}</p>
          <p><strong>Professor:</strong> ${sala.professor}</p>
          <p><strong>Dias:</strong> ${sala.diasSemana}</p>
          <p><strong>Horário:</strong> ${sala.horario}</p>
        </div>
      `;
    });

    listaSalas.innerHTML = html;
  }

  if (formSala) {
    formSala.addEventListener("submit", function (e) {
      e.preventDefault();

      const numeroSala = document.getElementById("numeroSala").value.trim();
      const andar = document.getElementById("andar").value;
      const numeroTurma = document.getElementById("numeroTurma").value.trim();
      const professor = document.getElementById("professorSala").value;
      const horario = document.getElementById("horario").value;

      const diasMarcados = document.querySelectorAll('input[name="diasSemana"]:checked');
      const diasSemana = Array.from(diasMarcados).map((dia) => dia.value);

      if (!numeroSala || !andar || !numeroTurma || !professor || !horario) {
        mensagemSala.textContent = "Preencha todos os campos.";
        mensagemSala.style.color = "red";
        return;
      }

      if (diasSemana.length === 0) {
        mensagemSala.textContent = "Selecione pelo menos um dia da semana.";
        mensagemSala.style.color = "red";
        return;
      }

      const novaSala = {
        numeroSala: numeroSala,
        andar: andar,
        numeroTurma: numeroTurma,
        professor: professor,
        diasSemana: diasSemana.join(", "),
        horario: horario
      };

      const salas = JSON.parse(localStorage.getItem("salas")) || [];
      salas.push(novaSala);

      localStorage.setItem("salas", JSON.stringify(salas));

      mensagemSala.textContent = "Sala cadastrada com sucesso!";
      mensagemSala.style.color = "green";

      formSala.reset();
      carregarSalas();
      carregarProfessoresNoSelect();
    });
  }

  carregarProfessoresNoSelect();
  carregarSalas();
});