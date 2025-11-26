const botao= document.getElementById("meuBotao");

botao.addEventListener("mouseover",()=>{
    botao.style.backgroundColor="lightgreen";
});
botao.addEventListener("mouseout",()=>{
    botao.style.backgroundColor="";
});
const campo = document.getElementById("campo");

campo.addEventListener("keydown",function(evento) {
    console.log("tecla pressionnada:${evento.key}");
});