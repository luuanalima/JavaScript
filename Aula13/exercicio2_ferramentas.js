const entrada = require('readline-sync');
const fs = require('fs');

ferramentas = []
const qtdFerramentas = entrada.questionInt("Digite quantas ferramentas deseja registrar? \n");
for (let i = 0; i < qtdFerramentas; i++) {
    console.log(`\nItem ${i + 1} de ${qtdFerramentas}:`);
    const nome = entrada.question("Digite o nome da ferramenta: ")
    const quantidade = entrada.questionInt("Digite a quantidade: ")
    const custoUnitario = entrada.questionFloat("Digite o custo unitario: ")
    ferramentas.push({ 
        nome: nome,
        quantidade: quantidade,
        custoUnitario: custoUnitario 
    });
}

const dados = JSON.stringify(ferramentas, null, 2);
const arquivo = "ferramentas.json";
fs.writeFileSync(arquivo, dados);

console.log(`\nRegistro concluido com sucesso. `);
console.log(`Verifique o arquivo '${arquivo}'`);

