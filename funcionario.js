let salarioInicial1995 = 1000;
let aumentoEm1996 = 0.15;
let aumentoEm1997 = 0.30;
let salarioAtual = salarioInicial1995 * (1 + aumentoEm1996) * (1 + aumentoEm1997);
console.log(`O salário atual do funcionário é R$ ${salarioAtual.toFixed(2)}`);

let numeros = prompt("Digite o seu salário inicial:");