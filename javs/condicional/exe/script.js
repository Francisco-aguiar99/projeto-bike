const botao = document.querySelector('button');
 
function somar(){
  const div = document.querySelector('div');
  const total = Number(div.innerText) + 1; /* transformando para numero usando o Number */
  if (total < 10){
    div.innerText = total + 1 ;
  } else {
    const boby = document.querySelector('body')
    boby.innerHTML += "Não e possível adicionar mais"
    console.log("Não e possível adicionar mais");
  }

}
if(botao){
  botao.addEventListener('click', somar)
}
