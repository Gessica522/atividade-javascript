let soma = 0;
let quantidade = 0;

let maior = null;
let menor = null;

while (true) {

    let numero = Number(prompt("Digite um número (0 para parar):"));

    if (numero == 0) {
        break;
    }

    soma += numero;
    quantidade++;

    if (maior == null || numero > maior) {
        maior = numero;
    }

    if (menor == null || numero < menor) {
        menor = numero;
    }
}

let media = soma / quantidade;

alert("Soma = " + soma);
alert("Média = " + media);
alert("Maior = " + maior);
alert("Menor = " + menor);

console.log("Soma =", soma);
console.log("Média =", media);
console.log("Maior =", maior);
console.log("Menor =", menor);