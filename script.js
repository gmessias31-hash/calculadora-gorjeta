const botao = document.getElementById('botaoCalcular');
const resultado = document.getElementById('resultado');

botao.addEventListener('click', () => {
    const conta = Number(document.getElementById('valorConta').value);
    const porcentagem = Number(document.getElementById('porcentagemGorjeta').value);
    // 🆕 Capturando o novo campo de pessoas
    const pessoas = Number(document.getElementById('quantidadePessoas').value);

    // Validação atualizada: não podemos dividir por zero ou pessoas negativas
    if (conta <= 0 || porcentagem < 0 || pessoas <= 0) {
        resultado.innerText = "⚠️ Por favor, insira valores válidos!";
        resultado.style.color = "#e74c3c";
        return;
    }

    // Matemática da conta
    const valorGorjeta = conta * (porcentagem / 100);
    const valorTotal = conta + valorGorjeta;
    
    // 🆕 Nova matemática: Divisão por pessoa
    const valorPorPessoa = valorTotal / pessoas;

    // Mostrando os resultados atualizados na tela
    resultado.innerText = `Gorjeta: R$ ${valorGorjeta.toFixed(2)}\nTotal: R$ ${valorTotal.toFixed(2)}\nCada um paga: R$ ${valorPorPessoa.toFixed(2)}`;
    resultado.style.color = "#27ae60";
});
