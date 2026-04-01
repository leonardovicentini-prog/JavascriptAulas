/*****************************************************
            Exercícios para fixação
*****************************************************/
/*
1. Crie uma variável e atribua o nome de uma pessoa;
2. Crie uma variável e atribua o nome de um banco;
3. Crie uma variável e atribua o número da agência;
4. Crie uma variável e atribua o número da conta;
5. Crie uma variável e atribua o saldo da conta;
6. Imprima(mostre) os dados e o saldo da conta;
7. Efetue e imprima 5 movimentações na conta;
8. Imprima novamente os dados e o saldo da conta;
9. Crie uma variável para calcular o total depositado e outra para o total sacado, e exiba esses valores;
*/

console.log("Sistema Bancário")

let nome = "Leonardo";
let banco = "Bradesco";
let agencia = "0198";
let conta = "253697";
let saldo = 3000;

console.log("Banco:", banco, "\nUsuário:", nome, "\nAgência:", agencia, "\nConta:", conta, "\nSaldo disponível: R$", saldo);

let pixrecebido1 = 100;
let mercado = 400;
let farmacia = 300;
let pix2recebido = 1000;
let shopping = 200;

let soma1 = saldo + pixrecebido1;
let saldo2 = 3100;
let sub1 = saldo2 - mercado;
let saldo3 = 2700
let sub3 = saldo3 - farmacia
let saldo6 = 2400
let soma2 = saldo6 + pix2recebido
let saldo4 = 3400
let sub2 = saldo4 - shopping
let saldo5 = 3200

console.log("\nExtrato da conta")
console.log("Você recebeu um pix de R$", pixrecebido1, "Seu saldo atual é: R$", soma1, "\nGasto de R$", mercado, "em Mercado.", "Seu saldo atual é: R$", sub1, "\nGasto de R$", farmacia, "em Frmácia.", "Seu saldo atual é: R$", sub3, "\nVocê recebeu um pix de R$", pix2recebido, "Seu saldo atual é: R$", soma2, "\nGasto de R$", shopping, "em Shopping.", "Seu saldo atual é: R$", sub2)

let gastostotal = mercado + farmacia + shopping;
let pixs = pixrecebido1 + pix2recebido;
let saldofinal = saldo - gastostotal + pixs

console.log("\nTotal")
console.log("Seu saldo inicial era R$", saldo, "\nSeus gastos totais foram R$", gastostotal, "\nVocê recebeu R$", pixs, "em transferências Pix.", "\nSeu saldo final é R$", saldofinal)
