/*
const livro = {
  nome: " O senhor dos Anéis",
  ano: 1954,
  autor: "J. R. R. Tolkien"
}

const filme = {
  nome: " O senhor dos Anéis",
  ano: 2001,
  direto: "Peter Jackson",
  autor: "J. R. R. Tolkien"
}


/*      sem argumento           */
function logCurso(){
  const nome = "JavaScript"
  console.log(nome)
}

/*  com argumento                        */
function curso( nome, horas){
  console.log('nome: ' + nome +' horas: ', horas)
}
 
/* fuçao com retorno */

function graca(nome, horas){
  console.log(nome,horas,"horas");
  /*return 'nome '+ nome + horas + 'horas'*/
  return {
    nome, 
    horas,
  };
}
/*
const fungraca = graca()
 console.log(graca)
*/



function livro(nome, ano, autor) {
  const objeto = {
    nome : nome.toUpperCase(),
    totalAnos: 2026 - ano ,
    frase: nome + ' por ' + autor,
  }
  /*  menor ainda 
  return {
    nome : nome.toUpperCase(),
    totalAnos: 2026 - ano ,
    frase: nome + ' por ' + autor,
  }
   */
  
  return objeto;

}

const fun_livro = livro('O Senhor dos Anéis', 1954, 'J. R. R. Tolkien');

console.log(fun_livro.frase)
