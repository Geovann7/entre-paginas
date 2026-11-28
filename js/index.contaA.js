document.addEventListener("DOMContentLoaded", () => {
  if (!validaSessao()) {
    window.location.href = "../index.html";
  } else {
    carregaItens();
  }

  document.getElementById("novo").addEventListener("click", () => {
    window.location.href = "novo_cliente.html";
  });
});

// Valida sessão
function validaSessao() {
  return localStorage.getItem("sessao") ? true : false;
}

// Carrega clientes e exibe na tabela
function carregaItens() {
  let listaClientes = JSON.parse(localStorage.getItem("listaClientes")) || [];

  if (listaClientes.length === 0) {
    const exemplo = { nome: "Teste", email: "teste@email.com", nasc: "2000-01-01", status: "Ativo" };
    listaClientes.push(exemplo);
    localStorage.setItem("listaClientes", JSON.stringify(listaClientes));
  }

  let html = `
    <table border="1" cellpadding="5">
      <tr>
        <th>Ações</th>
        <th>Nome</th>
        <th>Email</th>
        <th>Nasc</th>
        <th>Status</th>
      </tr>
  `;

  listaClientes.forEach((cliente, i) => {
    html += `
      <tr>
        <td>
          <button onclick="excluir(${i})">Excluir</button>
          <button onclick="bloquear(${i})">Bloquear</button>
        </td>
        <td>${cliente.nome}</td>
        <td>${cliente.email}</td>
        <td>${cliente.nasc}</td>
        <td>${cliente.status}</td>
      </tr>
    `;
  });

  html += `</table>`;
  document.getElementById("lista").innerHTML = html;
}

// Excluir cliente
function excluir(id) {
  let lista = JSON.parse(localStorage.getItem("listaClientes"));
  if (confirm("Deseja realmente excluir este cliente?")) {
    lista.splice(id, 1);
    localStorage.setItem("listaClientes", JSON.stringify(lista));
    carregaItens();
  }
}

// Bloquear cliente
function bloquear(id) {
  let lista = JSON.parse(localStorage.getItem("listaClientes"));
  if (lista[id].status === "Bloqueado") {
    alert("Este cliente já está bloqueado!");
  } else {
    lista[id].status = "Bloqueado";
    localStorage.setItem("listaClientes", JSON.stringify(lista));
    alert("Cliente bloqueado com sucesso!");
    carregaItens();
  }
}

