const contarVocales = (texto) => {
  let contador = 0;
  for (let letra of texto.toLowerCase()) {
    if ("aeiou".includes(letra)) contador++;
  }
  return contador;
};

console.log(contarVocales("Programación"));
