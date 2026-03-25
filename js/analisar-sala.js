const selectSala = document.getElementById("selectSala");
const resultadoSala = document.getElementById("resultadoSala");

function carregarSalasNoSelect() {
  const salas = JSON.parse(localStorage.getItem("salas")) || [];

  selectSala.innerHTML = '<option value="">Selecione uma sala</option>';

  salas.forEach((sala, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `Sala ${sala.numeroSala} - ${sala.andar}`;
    selectSala.appendChild(option);
  });
}

function verificarSala(index) {
  const salas = JSON.parse(localStorage.getItem("salas")) || [];

  if (index === "") {
    resultadoSala.innerHTML = "<p>Selecione uma sala.</p>";
    return;
  }

  const sala = salas[index];

  if (!sala) {
    resultadoSala.innerHTML = `
      <div class="card-sistema">
        <p style="color: green; font-weight: bold;">
          SALA DISPONÍVEL
        </p>
      </div>
    `;
    return;
  }

  // SE EXISTE → JÁ RESERVADA
  resultadoSala.innerHTML = `
    <div class="card-sistema">
      <p style="color: red; font-weight: bold;">
        SALA JÁ RESERVADA
      </p>

      <hr style="margin:10px 0">

      <p><strong>Sala:</strong> ${sala.numeroSala}</p>
      <p><strong>Andar:</strong> ${sala.andar}</p>
      <p><strong>Turma:</strong> ${sala.numeroTurma}</p>
      <p><strong>Professor:</strong> ${sala.professor}</p>
      <p><strong>Dias:</strong> ${sala.diasSemana}</p>
      <p><strong>Horário:</strong> ${sala.horario}</p>
    </div>
  `;
}

selectSala.addEventListener("change", function () {
  verificarSala(this.value);
});

carregarSalasNoSelect();
resultadoSala.innerHTML = "<p>Selecione uma sala para analisar.</p>";