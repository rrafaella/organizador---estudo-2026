let materias = JSON.parse(localStorage.getItem("materias")) || [];
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let provas = JSON.parse(localStorage.getItem("provas")) || [];

function salvarDados() {
  localStorage.setItem("materias", JSON.stringify(materias));
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
  localStorage.setItem("provas", JSON.stringify(provas));
}

function renderizar() {
  listaMaterias.innerHTML = "";
  materias.forEach(m => {
    listaMaterias.innerHTML += `<li>${m}</li>`;
  });

  listaTarefas.innerHTML = "";
  tarefas.forEach(t => {
    listaTarefas.innerHTML += `<li>${t}</li>`;
  });

  listaProvas.innerHTML = "";
  provas.forEach(p => {
    listaProvas.innerHTML += `<li>${p.nome} - ${p.data}</li>`;
  });
}

function adicionarMateria() {
  if (materiaInput.value) {
    materias.push(materiaInput.value);
    materiaInput.value = "";
    salvarDados();
    renderizar();
  }
}

function adicionarTarefa() {
  if (tarefaInput.value) {
    tarefas.push(tarefaInput.value);
    tarefaInput.value = "";
    salvarDados();
    renderizar();
  }
}

function adicionarProva() {
  if (provaInput.value && dataProva.value) {
    provas.push({
      nome: provaInput.value,
      data: dataProva.value
    });
    provaInput.value = "";
    dataProva.value = "";
    salvarDados();
    renderizar();
  }
}

renderizar();
