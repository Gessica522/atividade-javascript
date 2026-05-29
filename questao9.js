let maiores = 0;
let menores = 0;

while (true) {

    let nome = prompt("Digite o nome ou FIM para encerrar:");

    if (nome == "FIM") {
        break;
    }

    let idade = Number(prompt("Digite a idade:"));

    if (idade >= 18) {
        maiores++;
    } else {
        menores++;
    }
}

alert("Maiores de idade: " + maiores);
alert("Menores de idade: " + menores);

console.log("Maiores de idade =", maiores);
console.log("Menores de idade =", menores);