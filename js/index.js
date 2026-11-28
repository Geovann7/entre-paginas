// Aqui, o código já tenta associar o evento 'click' ao botão 'entrar' após o carregamento do script
document.getElementById("entrar").addEventListener('click', function () {
    login();
});


async function login() {
    // Recebendo os valores de login e senha
    var login = document.getElementById("email").value;
    var senha = document.getElementById("senha").value;


    // var tipo = document.getElementById("tipos").value;

    // Criando o formulário no JavaScript, para enviar dados via post, nao aparece na url
    const fd = new FormData();
    fd.append('login', login);
    fd.append('senha', senha);
    // fd.append('tipo', tipo);

    const mnsg = document.getElementById("mnsg");  // A variável 'mnsg' para exibir mensagens

    // Verificando se ambos os campos de login e senha estão preenchidos
    if (login && senha) {
       try {
        // Primeiro verificar se o usuário está bloqueado
        const verificarBloqueio = await fetch(`../php/bloquear_usuario.php?verificar_bloqueio=1&email=${encodeURIComponent(login)}`);
        const resultadoBloqueio = await verificarBloqueio.json();
        
        console.log("Verificação de bloqueio:", resultadoBloqueio);
        
        if (resultadoBloqueio.success && resultadoBloqueio.bloqueado) {
            mnsg.innerHTML = "Usuário bloqueado";
            mnsg.style.color = "red";
            console.log("Login bloqueado:", resultadoBloqueio.debug);
            return;
        }
        
        // Se não está bloqueado, fazer login normal
        const retorno = await fetch('../php/login.php', {
            method: "POST",
            body: fd
        });

        const resposta = await retorno.json();
        console.log(resposta);

        if (resposta.value) {
            alert(resposta.msg);
            window.location.href = "index_red.html";
        } else {
            mnsg.innerHTML = resposta.msg;
            mnsg.style.color = "red";
        }

    } catch (error) {
        mnsg.innerHTML = "Erro ao conectar com o servidor.";
        mnsg.style.color = "red";
    }
    }
}