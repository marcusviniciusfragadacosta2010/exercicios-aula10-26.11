let idade = 17;
let temAutorizacao = true;

let podeEntrar = idade >= 18 || temAutorizacao;

console.log("Pode entrar?", podeEntrar);

// Saída no terminal (com idade = 17 e temAutorizacao = true):
// Pode entrar? true