import { getPaisService } from "./services/getPaisService.js";
// Elements
const btn = document.getElementById("buscar-pais");
const salida = document.getElementById("nombre-pais");
const inputCountry = document.getElementById('id-pais');
// Globals
let paisId;
// Get Country Id
const getIdFromButton = () => {
    console.log("---------------------------------------");
    console.log("Llamada a la funcion GET ID FROM BUTTON");
    paisId = Number(inputCountry.value);
    if (isNaN(paisId)) {
        console.log('\tEl valor ingresado no es un número válido.');
        return;
    }
    console.log("\tValor del input: " + paisId);
    console.log("---------------------------------------");
};
// Events
btn.addEventListener('click', () => {
    console.log("---------------------------------------");
    console.log("Llamada al listener del boton buscar pais");
    getIdFromButton();
    console.log("\tLlamando a getIdFromInput()");
    try {
        findPais(paisId);
    }
    catch (error) {
        salida.textContent = error instanceof Error ? error.message : "Error inesperado";
    }
});
// Ejercicio 2
const findPais = (id) => {
    console.log("---------------------------------------");
    console.log("Llamada a la funcion FIND PAIS");
    console.log("---------------------------------------");
    getPaisService(id)
        .then((pais) => {
        console.log("---------------------------------------");
        console.log("\tLlamada a la funcion THEN");
        console.log("---------------------------------------");
        console.log(pais);
        salida.textContent = pais;
    })
        .catch(error => {
        console.log("---------------------------------------");
        console.log("Llamada a la funcion CATCH");
        console.log("---------------------------------------");
        console.log(error);
        salida.textContent = error;
    });
};
