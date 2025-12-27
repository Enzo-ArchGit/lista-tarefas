function adicionarTarefa() {
  const input = document.getElementById("novaTarefa");
  const texto = input.value.trim();

  if (texto !== "") {
    const li = document.createElement("li");
    li.textContent = texto;

    // Clique para remover tarefa
    li.onclick = () => li.remove();

    document.getElementById("lista").appendChild(li);
    input.value = "";
  }
}

