import { getPaisService } from "./services/getPaisService";

// Elements
const btn = document.getElementById("buscar-pais") as HTMLButtonElement
const salida = document.getElementById("nombre-pais") as HTMLDivElement
const inputCountry = document.getElementById('id-pais') as HTMLInputElement

// Globals
let paisId: number

// Get Country Id
const getIdFromButton = (): void => {
  console.log("---------------------------------------")
  console.log("Llamada a la funcion GET ID FROM BUTTON")

  paisId = Number(inputCountry.value)
  if (isNaN(paisId)) {
    console.log('\tEl valor ingresado no es un número válido.')
    return;
  }
  console.log("\tValor del input: " + paisId)
  console.log("---------------------------------------")
};

// Events
btn.addEventListener('click', () => {
  console.log("---------------------------------------")
  console.log("Llamada al listener del boton buscar pais")
  getIdFromButton();
  console.log("\tLlamando a getIdFromInput()")
  try {
    findPais(paisId)
  } catch (error) {
    salida.textContent = error instanceof Error ? error.message : "Error inesperado";
  }
});

// Ejercicio 2
const findPais = (id: number): void => {
  console.log("---------------------------------------");
  console.log("Llamada a la funcion FIND PAIS");
  console.log("---------------------------------------");
  getPaisService(id)
    .then((pais: String)  => {
      console.log("---------------------------------------");
      console.log("\tLlamada a la funcion THEN");
      console.log("---------------------------------------");
      console.log(pais);
      salida.textContent = pais as string;
    })
    .catch(error => {
      console.log("---------------------------------------");
      console.log("Llamada a la funcion CATCH");
      console.log("---------------------------------------");
      console.log(error);
      salida.textContent = error;
    });
}
