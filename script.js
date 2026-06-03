function mostrarMensaje(texto) {

    let mensaje = document.getElementById("mensaje");

    mensaje.innerHTML = texto;

    setTimeout(() => {
        mensaje.innerHTML = "";
    }, 1000);
}

function validarLogin() {

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if (usuario === "user" && password === "1234") {

        window.location.href = "bienvenido.html";

    } else if (usuario !== "user" && password === "1234") {

        mostrarMensaje("Usuario incorrecto");

    } else if (usuario === "user" && password !== "1234") {

        mostrarMensaje("Contraseña incorrecta");

    } else {

        mostrarMensaje("Usuario y contraseña incorrectos");

    }
}