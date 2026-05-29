let n = Number(prompt("Digite um número:"));

for (let num = 2; num <= n; num++) {

    let primo = true;

    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            primo = false;
        }
    }

    if (primo) {
        console.log(num);
    }
}