
/*
const elemento = document.querySelector("p")

if (elemento || document.querySelector('body')){
  console.log("teste")

  
}


const circulo = document.querySelector('#circulo');

function seguirMouse(event){
  circulo.style.top = event.y + "px";
  circulo.style.left = event.x + "px";

}

window.addEventListener('mousemove', seguirMouse);
  */

const elemento = document.querySelector('button');


function somar(event){
  console.log(event)

}
window.addEventListener('mousemove', somar);