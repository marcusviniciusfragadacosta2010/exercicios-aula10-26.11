let valorCompra = 80;
let clienteVip = false;

let freteGratis = valorCompra >= 100 || clienteVip;
let vaiPagarFrete = !freteGratis;

console.log("Frete grátis?", freteGratis);
console.log("Vai pagar frete?", vaiPagarFrete);

// Saída no terminal:
// Frete grátis? false
// Vai pagar frete? true