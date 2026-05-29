let temperatura = Number(prompt("Digite a temperatura:"));

let opcao = prompt("Digite C para Celsius ou F para Fahrenheit");

let resultado;

if (opcao == "C") {
    resultado = (temperatura * 9/5) + 32;
    alert("Fahrenheit = " + resultado);
} else if (opcao == "F") {
    resultado = (temperatura - 32) * 5/9;
    alert("Celsius = " + resultado);
} else {
    alert("Opção inválida");
}