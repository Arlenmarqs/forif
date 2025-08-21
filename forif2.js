// - Encontrando a soma dos números pares em um intervalo:

let soma = 0

for (let index = 1; index <=30; index++) {
    if (index % 2 === 0) {
        soma += index         
    }
}
console.log(`A soma dos números pares neste intervalo é:${soma}`);
