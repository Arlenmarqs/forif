// - Maior numero de uma lista

let numeros = [12,7,34,90,23,4,6,9,11]
let maior = numeros[0];
for (let index = 1; index < numeros.length; index++) {
    if (numeros[index] > maior) {
        maior = numeros[index]
    }
}
console.log(`O maior número é:${maior}`);
