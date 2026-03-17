// -------------------------------------
// Gestión de pestañas (NO MODIFICAR)
// -------------------------------------

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

// -------------------------------------
// 1. Adivina el número
// -------------------------------------
//Referencia al DOM
const $inputNumero = document.querySelector("#inputNumero");
const $btnComprobarNumero = document.querySelector("#btnComprobarNumero");
const $btnReiniciarNumero = document.querySelector("#btnReiniciarNumero");
const $mensajeNumero = document.querySelector("#mensajeNumero");
const $error = document.querySelector("#error");
const $intentosNumero = document.querySelector("#intentosNumero");

//iniciar
iniciar();

// TODO: Variables del juego
let numeroSecreto = 0;
let intentos = 0;
let numerosUsados = [];

TIEMPO_MENSAJE_ERROR = 2000;

// TODO: Funciones del juego


function numeroAleatorio() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
}
function nuevaPartida() {
    generarNumero();
    intentos = 0;
    numerosUsados = [];

    input.value = "";
    mensaje.textContent = "";
    error.textContent = "";
    intentosTexto.textContent = intentos;
}



function numeroValido() {
    let valor = input.value;
    let numero = Number(valor);


    mensaje.textContent = "";
    error.textContent = "";


    if (valor == "" || numero < 1 || numero > 100) {
        error.textContent = "Número no válido (1-100)";
        return;
    }

    numerosUsados.push(numero);
    intentos = intentos + 1;
    intentosTexto.textContent = intentos;

    if (numero == numeroSecreto) {
        mensaje.textContent = "Has acertado en " + intentos + " intentos";
    } else {
        let diferencia = Math.abs(numero - numeroSecreto);
        let pista = "";

        if (diferencia > 20) {
            pista = "Frío";
        } else if (diferencia >= 10) {
            pista = "Caliente";
        } else {
            pista = "Te quemas";
        }

        if (numero < numeroSecreto) {
            mensaje.textContent = "El número es MAYOR - " + pista;
        } else {
            mensaje.textContent = "El número es MENOR - " + pista;
        }
    }
}



// TODO: Eventos del juego
$btnComprobarNumero.addEventListener("click", function (e) {
    e.preventDefault();
    numeroValido();
});


$btnReiniciarNumero.addEventListener("click", function (e) {
    e.preventDefault();
    nuevaPartida();
});

// -------------------------------------
// 2. Siete y medio
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego


// -------------------------------------
// 3. Piedra, papel o tijera
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego
