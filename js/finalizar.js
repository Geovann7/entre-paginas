document.getElementById("finalizar").addEventListener("click", function () {

    const livro = document.getElementById("nome_livro").value;
    const qtd = document.getElementById("quantidade").value;
    const valor = document.getElementById("valor_total").value;
    const pagamento = document.querySelector("input[name='pagamento']:checked");

    if (!livro || !qtd || !valor || !pagamento) {
        document.getElementById("mensagem").innerHTML = "Preencha todos os campos.";
        return;
    }

    const dados = {
        nome_livro: livro,
        quantidade: qtd,
        valor_total: valor,
        pagamento: pagamento.value
    };

    fetch("../php/salvar_pedido.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })
    .then(r => r.text())
    .then(resposta => {
        document.getElementById("mensagem").innerHTML = resposta;
    });
});
