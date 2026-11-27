// Pede um número ao usuário e converte para valor numérico
let numero = Number(prompt("Digite um número:"));

// Verifica se o resto da divisão por 2 é igual a 0 (resultado será true ou false)
let ehPar = (numero % 2) === 0;

// Mostra o resultado (true ou false)
console.log(ehPar);
alert(ehPar);