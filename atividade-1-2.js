const aluno = {
    nome: "André",
    idade: 23,
    cidade: "Campina Grande"
};

for (let chave in aluno) {
    console.log(chave + ": " + aluno[chave]);
}
// Resultado: nome: André, idade: 23, cidade: Campina Grande