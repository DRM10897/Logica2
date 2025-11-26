const namePokemon = document.getElementById("pokemon-name");
const tipoPokemon = document.getElementById("pokemon-type");
const ataquePokemon = document.getElementById("attacks-list");
const imagemPokemon = document.getElementById("pokemon-img")

const btn1 = document.getElementById("btn-pokemon-1")
const btn2= document.getElementById("btn-pokemon-2")
const btn3 = document.getElementById("btn-pokemon-3") 

btn1.addEventListener("click", function(){
    namePokemon.textContent = "Pikachu"
    tipoPokemon.textContent = "Tipo: Eletrico"
    ataquePokemon.innerHTML = "<li>Choque do Trovão</li> <li>Ataque Rápido</li> <li>Investida Elétrica</li> <li>Raio supremo</li>"
    imagemPokemon.setAttribute("src","imagens/pikachu.png")
    
 });   
    
btn2.addEventListener("click", function(){
    namePokemon.textContent = "Charmander"
    tipoPokemon.textContent = "Tipo: Fogo"
    ataquePokemon.innerHTML = "<li>Lança-chamas</li> <li>Garra de Fogo</li> <li>Garra de Fogo</li>"
    imagemPokemon.setAttribute("src","imagens/Charmander.png")
});

btn3.addEventListener("click", function(){
    namePokemon.textContent = "Squirtle"
    tipoPokemon.textContent = "Tipo: Água"
    ataquePokemon.innerHTML = "<li>Jato d' Água</li> <li>Bolhas</li> <li>Cauda de Água</li>"
    imagemPokemon.setAttribute("src","imagens/Squirtle.png")

});