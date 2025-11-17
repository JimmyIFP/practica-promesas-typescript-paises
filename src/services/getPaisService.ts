import { paises } from "../data/info"

export const getPaisService = async (id: number): Promise<String> => {
  console.log("---------------------------------------");
  console.log("Llamada a la funcion GET PAIS SERVICE");
  console.log("---------------------------------------");

  const promesa: Promise<String> = new Promise((resolve, reject) => {
    setTimeout(() => {
      const pais = paises.find(e => e.id === id)?.name;

      if (pais) {
        resolve(pais);
      } else {
        reject(`Pais con id ${id} no encontrado`);
      }

    }, 500);
  });

  return promesa
}