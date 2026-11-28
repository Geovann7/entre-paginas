document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  if (!form) return; 

  form.addEventListener("submit", function (event) {

    event.preventDefault();
    const titulo = document.getElementById("titulo_livro").value.trim();
    const autor = document.getElementById("autor_livro").value.trim();
    const genero = document.getElementById("genero_livro").value.trim();
    const estado = document.getElementById("estado_livro").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (!titulo || !autor || !genero || !estado || !descricao) {
      alert("Por favor, preencha todos os campos antes de enviar a doação.");
      return;
    }

    const confirmar = confirm("Tem certeza que deseja enviar esta doação?");
    if (!confirmar) {
      return; 
    }
    form.submit();
    setTimeout(() => {
      form.reset();
    }, 1000);
  });
});