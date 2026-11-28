// Espera o carregamento completo do DOM (estrutura HTML pronta)
document.getElementById("account").addEventListener('click',conta_red);


 async function conta_red() {
    const resposta= await fetch("../php/tipagem.php");
    const resp =  await resposta.json();
    const tipagem = resp.tipos;

    console.log(tipagem);

    switch(tipagem){
        case "cliente":     window.location.href = "../home/index_contaC.html";
        break;
        case "vendedor":     window.location.href = "../home/index_contaV.html";
        break;
        case "admin":     window.location.href = "../home/index_contaA.html";
        break;
        case "bloqueado":window.location.href = "../home/index_bloq.html";
        break;
    }
    // Redirecionando para outra página após o login

}


