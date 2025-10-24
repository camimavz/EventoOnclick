let boton = document.getElementById("login-button");

boton.onclick = function(){
    if(boton.innerText === "Iniciar sesión"){
        boton.innerText = "Cerrar sesión";
    }else{
        boton.innerText = "Iniciar sesión";
    }
};

let botonDefinicion = document.querySelector(".add-definicion");

botonDefinicion.addEventListener("click", function(){
    botonDefinicion.style.display = "none";
})

document.querySelectorAll(".like-button").forEach(function (boton) {
    boton.addEventListener("click", function(){

        let texto = boton.innerText;
        let numero = parseInt(texto);
        let nuevonumero = numero + 1;
        boton.innerText = nuevonumero + " me gusta";

        if (boton.classList.contains("alerta")){
            alert("Gato Atrigrado was liked")
        }
    });
})