let titulo =document.querySelector('h1');
titulo.innerHTML = 'Hora do desafio';

function clicarConsole() {
    console.log('O botão foi clicado');
}

function clicarAlert() {
    alert('Eu amo JavaScript');
}

function clicarPrompt() {
    let cidade = prompt('Diga o nome de uma cidade do Brasil: ');
    alert('Estive em ' + cidade + ' e lembrei de você!');
}

function clicarSoma() {
    let num1 = parseInt(prompt('Digite o primeiro número: '));
    let num2 = parseInt(prompt('Digite o segundo número: '));

    let resultado = num1 + num2;
    alert('A soma dos 2 números é igual a: ' + resultado);
}