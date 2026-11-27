let a = 10;
let b = 4;

// Contas (+ - * / %)
console.log(a, "+", b, "=", a + b);
console.log(a, "-", b, "=", a - b);
console.log(a, "*", b, "=", a * b);
console.log(a, "/", b, "=", a / b);
console.log(a, "%", b, "=", a % b);

// Comparações (=== !== > < >= <=)
console.log(a, "=== " + b + "?", a === b);
console.log(a, "!== " + b + "?", a !== b);
console.log(a, "> " + b + "?", a > b);
console.log(a, "< " + b + "?", a < b);
console.log(a, ">= " + b + "?", a >= b);
console.log(a, "<= " + b + "?", a <= b);

// Bônus: verifica se ambos são pares
let doisPares = (a % 2 === 0) && (b % 2 === 0);
console.log("Os dois são pares?", doisPares);

// Saída no terminal:
// 10 + 4 = 14
// 10 - 4 = 6
// 10 * 4 = 40
// 10 / 4 = 2.5
// 10 % 4 = 2
// 10 === 4? false
// 10 !== 4? true
// 10 > 4? true
// 10 < 4? false
// 10 >= 4? true
// 10 <= 4? false
// Os dois são pares? true