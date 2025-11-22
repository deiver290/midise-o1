let notas = [4.0, 3.5, 5.0, 2.8, 4.2];
let suma = 0;

for (let nota of notas) {
  suma += nota;
}
let promedio = suma / notas.length;
console.log("Promedio:", promedio);
