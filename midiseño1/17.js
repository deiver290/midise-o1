let personas = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 31 },
  { nombre: "Pedro", edad: 28 }
];

for (let persona of personas) {
  if (persona.edad > 30) {
    console.log("Primera persona mayor de 30:", persona.nombre);
    break;
  }
}
