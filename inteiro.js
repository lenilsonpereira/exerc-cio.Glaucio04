let numeros = prompt("Digite 10 números inteiros separados por vírgula:");
let listaNumeros = numeros.split(",").map(Number);

if (listaNumeros.length !== 10) {
    console.log("Por favor, digite exatamente 10 números.");
} else {
    let pares = 0;
    let impares = 0;
    for (let num of listaNumeros) {
        if (num % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
    console.log(`Quantidade de números pares: ${pares}`);
    console.log(`Quantidade de números ímpares: ${impares}`);}