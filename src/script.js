// Programa em JavaScript que simule um pequeno cadastro de alunos
const alunos = [
  { nome: "Jéssica", idade: 24, curso: "ADS", nota: 9.5 },
  { nome: "Harry", idade: 28, curso: "Paleontologia", nota: 6.0 },
  { nome: "Luan", idade: 19, curso: "Artes Cênicas", nota: 7.0 },
];

alunos.forEach((aluno) => {
  console.log(`Nome: ${aluno.nome}`);
  console.log(`Curso: ${aluno.curso}`);
  console.log(`Nota: ${aluno.nota}`);

  let situacao = aluno.nota >= 7 ? "Aprovado(a)" : "Reprovado(a)";
  console.log(`${aluno.nome} está ${situacao}`);
});
