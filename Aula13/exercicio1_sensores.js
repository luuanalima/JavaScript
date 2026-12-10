const fs = require('fs');

console.log("=== SISTEMA DE MONITORAMENTO DE SENSORES ===");

const sensores = [
    {codigo: 1001, tipo: "Temperatura", leituraAtual: 40.8, status: "Operando"},
    {codigo: 1002, tipo: "Pressão", leituraAtual: 6, status: "Operando"},
    {codigo: 1003, tipo: "Temperatura", leituraAtual: 140.9, status: "Alerta!"}
]

const dados = JSON.stringify(sensores, null, 2);
const arquivo = "monitoramento.json";

fs.writeFileSync(arquivo, dados);

console.log(`\nMonitoramento concluido com sucesso. `);
console.log(`Verifique o arquivo '${arquivo}'`);