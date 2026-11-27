let minutos = 135;

let minutosRestantes = minutos % 60;
let horas = (minutos - minutosRestantes) / 60;

console.log(horas, "h e", minutosRestantes, "min");

// Saída no terminal:
// 2 h e 15 min