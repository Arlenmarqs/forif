// - Percorrer um array de objetos e mostrar somente os que tem preço maior que 30: 

// const produtos = [
//     { nome: "Camiseta", preco: 25.00 },
//     { nome: "Calça", preco: 35.00 },
//     { nome: "Boné", preco: 15.00 },
//     { nome: "Jaqueta", preco: 50.00 }
// ];

const produtos = [
    { nome: "Camiseta", preco: 25.00 },
    { nome: "Calça", preco: 35.00 },
    { nome: "Boné", preco: 15.00 },
    { nome: "Jaqueta", preco: 50.00 }
];
for (let index = 0; index < produtos.length; index++) {
    if (produtos[index].preco > 30) {
        console.log(`Os preços maiores de R$ 30,00 são: ${produtos[index].nome} - ${produtos[index].preco}`);

    }
}