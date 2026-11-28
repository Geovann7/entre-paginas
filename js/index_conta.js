
document.getElementById("sair").addEventListener('click', sair);
document.getElementById("cads").addEventListener('click', cadsr);
document.getElementById("deletarAcc").addEventListener('click', apg);
document.getElementById("editar").addEventListener('click', editar);
document.getElementById("senha").addEventListener('click', mostrar);

async function carregar() {
  const resp = await fetch("../php/load_cliente.php");
  const usuario = await resp.json();
  const Pnome = usuario.pnome
  const Unome = usuario.unome;
  const Tel = usuario.tel;
  const Endereco = usuario.endereco;
  const Cpf = usuario.cpf;
  const Maior = usuario.maior;
  const Login = usuario.email;
  const Senha = usuario.senha;


  console.log(usuario);
  console.log(Senha);
  if (!usuario) return;


  document.getElementById("firstname").value = Pnome;
  document.getElementById("lastname").value = Unome;
  document.getElementById("telefone").value = Tel;
  document.getElementById("endereco").value = Endereco;
  document.getElementById("cpf").value = Cpf;
  document.getElementById("maior").value = Maior;
  document.getElementById("email").value = Login;
  document.getElementById("Isenha").value = Senha;
}
window.addEventListener('DOMContentLoaded', carregar)

async function sair() {
  await fetch("../php/logout.php");

  alert('Saindo...');

  window.location.href = "index.html";


}

async function cadsr() {
  window.location.href = "index_cad.html";
}

async function apg() {
  
  const resposta=  await fetch("../php/d_cliente.php");
const resp = await resposta.json();
if(resp.value){
    alert('Excluindo...');
window.location.href = "index.html";

} else{
      alert('Erro...');

}

  }

  


async function editar() {
  // Recebendo os outros valores 

  const Fnome = document.getElementById("firstname").value;
  const Lnome = document.getElementById("lastname").value;
  const Tel = document.getElementById("telefone").value;
  const Endereco = document.getElementById("endereco").value;
  const Cpf = document.getElementById("cpf").value;
  // const Tipo = document.getElementById("tipos").value;
  const Maior = document.getElementById("maior").value;

  // Recebendo os valores de login e senha
  const login = document.getElementById("email").value;
  const senha = document.getElementById("Isenha").value;

  const fd = new FormData();
  fd.append("firstname", Fnome);
  fd.append("lastname", Lnome);
  fd.append("telefone", Tel);
  fd.append("endereco", Endereco);
  fd.append("cpf", Cpf);
  fd.append("maior", Maior);
  fd.append("email", login);
  fd.append("senha", senha);


  //ta fznd a função do localstorage noq diz pra salvar, só apaguei o retorno igual no index.cad q ta comentado
  const retorno = await fetch("../php/u_cliente.php", {
    method: "POST",
    body: fd
  });
  const ret = await retorno.json();
  if (ret.value) {
    alert("Perfil atualizado com sucesso!");

  } else {
    alert("Erro");

  }


}

async function mostrar() {
  const inputSenha = document.getElementById("Isenha"); // define o input
  const btnToggle = document.getElementById("senha");
  if (inputSenha.type === "password") {
    inputSenha.type = "text"; // mostra a senha
    btnToggle.textContent = "Ocultar"; // muda o texto do botão
  } else {
    inputSenha.type = "password"; // esconde a senha
    btnToggle.textContent = "Mostrar  ";
  }
}