
// LÓGICA DE PROGRAMACIÓN 1
// 1. Solicitar los tres números
const prompt = require('prompt-sync')();

let numero1 = Number(prompt("Ingresa el primer número:"));
let numero2 = Number(prompt("Ingresa el segundo número:"));
let numero3 = Number(prompt("Ingresa el tercer número:"));


// 2. Guardar los números en un array
let numeros = [numero1, numero2, numero3];

// 3. Ordenar de menor a mayor
numeros.sort(function (a, b) {
    if (a < b) {
        return -1; // Si 'a' es menor que 'b', pon 'a' primero
    } else if (a > b) {
        return 1;  // Si 'a' es mayor que 'b', pon 'b' primero
    } else {
        return 0;  // Si son iguales, déjalos en su posición
    }
});


// 4. Identificar menor, centro y mayor
let menor = numeros[0];
let centro = numeros[1];
let mayor = numeros[2];


// 5. Mostrar los resultados
console.log("Número menor:", menor);
console.log("Número del centro:", centro);
console.log("Número mayor:", mayor);

console.log("De menor a mayor:", numeros);


// 6. Crear una copia para ordenar de mayor a menor
let mayorAMenor = numeros.slice(); // Crea la copia
mayorAMenor.reverse();             // Lo invierte
console.log("De mayor a menor:", mayorAMenor);

// 7. Verificar si los tres números son iguales
if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los tres números son iguales.");
} else if (numero1 === numero2 || numero1 === numero3 || numero2 === numero3) {
    // 8. Verificar si existe algún número repetido
    console.log("Hay números iguales entre los valores ingresados.");
} else {
    // 9. Si todos son diferentes
    console.log("Los tres números son diferentes.");
}