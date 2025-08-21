// - Contar quantas letras 'a' há em uma string:

const palavra = `paralelepípedo`;
let conta = 0

for (let index = 0; index < palavra.length; index++) {
    if (palavra[index] === `a`) {
        conta++
    }
    
}
console.log(`A palavra tem ${conta} letras a`);
