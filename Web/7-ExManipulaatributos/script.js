const titulo = document.getElementById("titulo");
const descricao = document.querySelector(".descricao");
const foto = document.getElementById("foto");
const botao = document.getElementById("btn");

botao.addEventListener("click",function(){

    titulo.textContent = "Sumiu a coxinha";
    descricao.innerHTML = "<em>Agora o texto mudou e está em itálico.</em>";

    foto.setAttribute("src", "https://d1muf25xaso8hp.cloudfront.net/https://img.criativodahora.com.br/2023/11/criativo-6562b1177342dMjUvMTEvMjAyMyAyM2g0NA==.jpg?w=1000&h=&auto=compress&dpr=1&fit=max", width="300",height="300" );
    foto.setAttribute("alt","Nova imagem");
    titulo.style.color = "red";
    titulo.style.fontSize = "28px";
    descricao.classList.toggle("ativo");
})