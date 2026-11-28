// Aqui, o código já tenta associar o evento 'click' ao botão 'entrar' após o carregamento do script
document.getElementById("cadsr").addEventListener('click', function () {
    cadsr();
});


async function cadsr() {
    // Recebendo os outros valores 
    var Fnome = document.getElementById("firstname").value;
    var Lnome = document.getElementById("lastname").value;
    var Tel = document.getElementById("telefone").value;
    var Endereco = document.getElementById("endereco").value;
    var Cpf = document.getElementById("cpf").value;
    var Tipo = document.getElementById("tipos").value;
    var Maior = document.getElementById("maior").value;
    
    // Recebendo os valores de login e senha
    var login = document.getElementById("login").value;
    var senha = document.getElementById("senha").value;



    const mnsg = document.getElementById("mnsg");  // A variável 'mnsg' para exibir mensagens

    // Verificando se ambos os campos de login e senha estão preenchidos
    if (login && senha && Fnome && Lnome && Tel && Endereco && Cpf && Tipo && Maior) {

        // Criando o formulário no JavaScript, para enviar dados via post, nao aparece na url
        const fd = new FormData();
        fd.append('firstname', Fnome);
        fd.append('lastname', Lnome);
        fd.append('tel', Tel);
        fd.append('endereco', Endereco);
        fd.append('cpf', Cpf);
        fd.append('tipo', Tipo);
        fd.append('maior', Maior);
        fd.append('login', login);
        fd.append('senha', senha);
        try {   

            // const retorno 
            await fetch('../php/cadastro.php', {
                method: "POST",
                body: fd
            });
            // const resposta = await retorno.json();
            // console.log(resposta);

            alert("Cadastro realizado com sucesso!");

            // Redireciona para a página de login
            window.location.href = "index.html";
        } catch {
            mnsg.innerHTML = "Erro ao conectar com o servidor!";
            mnsg.style.color = "red";
        }




    } else {
        mnsg.innerHTML = "Preencha todos os campos!";
        mnsg.style.color = "red";
    }
}
