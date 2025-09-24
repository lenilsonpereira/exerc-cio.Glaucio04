let numeros = prompt("Digite os números separados por vírgula:");
let lista = numeros.split(",").map(Number);

let menor = lista[0];
let maior = lista[0];
let soma = 0;

for (let i = 0; i < lista.length; i++) {
    soma += lista[i];
    if (lista[i] < menor) {
        menor = lista[i];
    }
    if (lista[i] > maior) {
        maior = lista[i];
    }
}

console.log("Menor valor:", menor);
console.log("Maior valor:", maior);
console.log("Soma dos valores:", soma);