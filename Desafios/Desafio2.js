// Criar uma função que exibe "Olá, mundo!" no console.
function exibirOlaMundo() {
    console.log('Olá, mundo!');
}

exibirOlaMundo();

// Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
function exibirOla(nome) {
    console.log('Olá ' + nome + '!');
}

exibirOla('Rafael');

// Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function calcularDobro(numero) {
    return numero * 2;
}

let resultado = calcularDobro(10);
console.log(resultado);

// Criar uma função que recebe três números como parâmetros e retorna a média deles.
function calcularMedia(num1, num2, num3) {
    return (num1 + num2 + num3) / 3;
}

let media = calcularMedia(5, 10, 15);
console.log*(media);

// Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function retornarMaiorNumero(num1, num2) {
   return num1 > num2 ? num1 : num2;
}

let maiorNumero = retornarMaiorNumero(7, 12);
console.log(maiorNumero);

// Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function calcularQuadrado(numero) {
    return numero * numero;
}

let quadrado = calcularQuadrado(4);

console.log(quadrado);
