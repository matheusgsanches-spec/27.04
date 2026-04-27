// const array = [1, 2, 3, 4, 5]

// for (let i = 0; i < array.length; i++) {
//     console.log(array[i])
// }

// const array2 = [1, 2, 3, 4, 5]

// for (let i = 0; i < array2.length; i++) {
//     if (array2[i] > 6) {
//         console.log(array2[i])
//     }
// }


// const objeto = {
//     nome: "Sanches",
//     idade: 15,
// }

// console.log(objeto.nome)

// const objeto2 = [
//     { nome: "Sanches", idade: 15 },
//     { nome: "eduardo", idade: 19 }]

// for (let i = 0; i < objeto2.length; i++) {
//     console.log(objeto2[i].nome)
// }

// const objeto3 = [
//     { nome: "Sanches", idade: 15 },
//     { nome: "eduardo", idade: 19 }]

// for (let i = 0; i < objeto3.length; i++) {
//     if (objeto3[i].idade > 18) {
//         console.log(objeto3[i].idade)
//     }
// }

// const objeto4 = [
//     { nome: "Sanches", idade: 15 },
//     { nome: "eduardo", idade: 19 }]

// let contador = 0;

// for (let i = 0; i < objeto4.length; i++) {
//     if (objeto4[i].idade > 18) {
//         contador++
//     }
// }
// console.log(contador)

// // const array0 = ["cenoura","laranja","mamao"]
// // const ultimoIndice= array0.length -1;
// // console.log(array0[ultimoIndice])


// const array = [0, 1, 2, 3, 4, 5]

// const dobrados = array.map(num => num * 2)

// console.log(dobrados)


// const array2 = [0, 1, 2, 3, 4, 5]

// const pares = array2.filter(num => num % 2 === 0)

// console.log(pares)

// const precos = [10, 20, 30];


// const total = precos.reduce((acumulador, precoAtual) => {
//     return acumulador + precoAtual
// }, 0)

// console.log(total)


// const candidatos = [
//     { nome: "sanches", idade: 15, nota: 5 },
//     { nome: "eduardo", idade: 20, nota: 3 },
//     { nome: "bernardo", idade: 99, nota: 8 },
//     { nome: "sancheszz", idade: 18, nota: 10 },];

// const adulto = candidatos.filter(c => c.idade >= 18)
// const notas = candidatos.map(c => c.nota)
// const soma =candidatos.reduce((acc, nota) => acc + nota , 0)


// console.log(soma)

//1
const impostos = [10, 25, 40]

const IVA = impostos.map(num => num * 1.23)

console.log(IVA)

//2
const nomes = ["sol", "programação", "mar", "javaScript,", "céu"];

const nomeMaior = nomes.filter(nomes => nomes.length > 5)

console.log(nomeMaior)

//3

const array10 = [{ nome: 'Rato', preço: 20 }, { nome: 'Teclado', preço: 45 }, { nome: 'Monitor', preço: 150 }]

const valorTotal = array10.reduce((acumulador,item)=> acumulador + item.preço,0)

console.log(valorTotal)

//4
const produtos = [
  { id: 1, nome: 'T-shirt', categoria: 'roupa', preco: 15 },
  { id: 2, nome: 'Fones', categoria: 'eletrónica', preco: 50 },
  { id: 3, nome: 'Sapatilhas', categoria: 'roupa', preco: 80 },
  { id: 4, nome: 'Powerbank', categoria: 'eletrónica', preco: 30 }
];

const filtrar = produtos.filter(nome => nome.categoria === "eletrónica")
console.log(filtrar)

const valor = produtos.map(num => num.preco)
console.log(valor)

const somar = produtos.reduce((acumulador,total) => acumulador+total.preco,0)
console.log(somar)