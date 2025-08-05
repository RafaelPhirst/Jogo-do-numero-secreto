// Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.
function calcularIMC(altura, peso) {
    let imc = peso / (altura *altura);
}

testarImc = calcularIMC(1.75, 70);

// Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
function calcularFatorial(numero) {
    
}

// Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.
function converterDolar(valorDolar) {
    let cotacaoDolar = 4.80;
    let valorReais = valorDolar * cotacaoDolar;
    return valorReais;
}

let valorReais = converterDolar(100);
console.log(valorDolar + 'dólares equivalem a R$ ' + valorReais);

// Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.
function calcularAreaPerimetroRetangulo(altura, largura) {
    let area = altura * largura;
    let perimetro = 2 * (altura + largura);
}

calcularAreaPerimetroRetangulo(3, 4);
console.log('Área: ' + area + ' m², Perímetro: ' + perimetro + ' m');

// Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.
function calcularAreaPerimetroCirculo(raio) {
    let pi = 3.14;
    let area = pi * (raio * raio);
    let perimetro = 2 * pi * raio;
}

calcularAreaPerimetroCirculo(5);
console.log('Área: ' + area + ' m², Perímetro: ' + perimetro + ' m');

// Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
function tabuada(numero) {
    let contador = 0;
    while (contador <= 10) {
        resultado = numero * contador;
        console.log(numero + ' X ' + contador + ' = ' + resultado);
    }
    contador++
}

tabuada(5);