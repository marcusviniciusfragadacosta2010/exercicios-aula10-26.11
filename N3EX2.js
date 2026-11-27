let numero = 7;
let texto = "7";

console.log("numero === 7?", numero === 7);
console.log("numero === texto?", numero === texto);
console.log("numero === Number(texto)?", numero === Number(texto));

// Explicação: A comparação (numero === texto) deu false porque o operador ===
// verifica tanto o valor quanto o tipo de dado. Mesmo ambos tendo o valor 7,
// 'numero' é do tipo Number (número) e 'texto' é do tipo String (texto).

// Saída no terminal:
// numero === 7? true
// numero === texto? false
// numero === Number(texto)? true