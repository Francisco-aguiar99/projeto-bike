/* Objeto */
/*
const curso ={
  nome: "javaScript",
  completar(){
    console.log('Curso Completo')
  },
}
console.log(curso.nome)
curso.completar()
*/
// uma foma de comentar 
/** outra forma  de comentar */
/** @param {MouseEvent} evento */
/** 
const ativar = document.querySelector('.ativar');
function ativarAoClick(evento){
  console.log(evento.x)
}

ativar.addEventListener("click", ativarAoClick)

console.log(ativar)
*/

/** Interação  */

/** 
const botao  = document.querySelector('.botao');

function mostrar(){
  const texto = document.querySelector('.texto')
  texto.classList.toggle("ativar")
}


botao.addEventListener('click', mostrar)

*/

/** 
const larguraTela = window.innerWidth

function coordenaMouse(event){
  const coordenadas ={
    x: event.x,
    y: event.y
  };
  console.log(coordenadas)

}
window.addEventListener("mousemove", coordenaMouse);
*/

const circulo = document.querySelector('#circulo');

function seguirMouse(event){
  circulo.style.top = event.y + "px";
  circulo.style.left = event.x + "px";

}

window.addEventListener('mousemove', seguirMouse);