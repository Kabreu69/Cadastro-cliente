const API_URL = "https://crudcrud.com/api/ae012c24ec9444cd8d961d67b189af11/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

//Carregar clientes ao abrir
window.onload = listarClientes;

//Cadastrar cliente
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const cliente = { nome, email };

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cliente)
  });

  form.reset();
  listarClientes();
});

//Listar clientes
async function listarClientes() {
  lista.innerHTML = "";

  const res = await fetch(API_URL);
  const clientes = await res.json();

  clientes.forEach(c => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${c.nome} - ${c.email}
      <button onclick="excluirCliente('${c._id}')">Excluir</button>
    `;

    lista.appendChild(li);
  });
}

//Excluir cliente
async function excluirCliente(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  listarClientes();
}