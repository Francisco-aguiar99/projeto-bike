/*                     Array                              */
/* Uma Array [] representa uma lista de dados. Para retornar um valor passamos o [index] na frete da variável, o index começa em 0. */

const lista = ['JavaScript', 'HTML', 'CSS', 'JAVA', 'C++', 'RUBI', 'python'];

/*   console.log(lista); /* Dessa for tudo e mostra na tala do console */

/* A forma abaixo e mostrando o index= a posiçao usando numeros,
 depos e so usar console.log(js) para mostra na tela 
*/
const js = lista[0];
const ht = lista[1];
const cs = lista[2];

/*                        Loop                                */

/*  Um loop pode ser utilizado para execultar um código pra cada item da array  */ 

/*  const lista = ['JavaScript', 'HTML', 'CSS'];  usando a lista que foi criada na linha 4, segui abaixo o restante do codigo.  */

/*
const body = document.querySelector('body');
for (let index = 0; index < lista.length; index++ ){
   const item = lista[index];
   /*
  /* body.innerHTML += '<li>' + lista[index] + '</li>';
  
}



/*                             forEach                      */
 /*  Array e objetos que se parecem com Array´s possuem o método o método forEach. Esse método recebe uma funções que executada para cada item do Array  */

const body = document.querySelector('body');
function logarItems(item, index){
  body.innerHTML += '<li>' + lista[index] + ' no index ' + index ;
  console.log(item, 'no index:', index);
}
lista.forEach(logarItems);

// Você pode escrever a função no argunto:
lista.forEach(function(item,index) {
  console.log(item, 'no index:', index);
});

const links = document.querySelectorAll('nav a');

function logHref(item){
  const  href = item.href;
  console.log(href) ;
}

links.forEach(logHref)