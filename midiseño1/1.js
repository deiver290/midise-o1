let nombre = "Juan";
let hobby = "fútbol";
console.log("Hola, soy " +alejandro+ " y me gusta el " + futbol);
console.log(`Hola, soy ${alejandro} y me gusta el ${futbol}`);

2

let num1 = 5.7;
let num2 = 3.2;

let suma = num1 + num2;
let multiplicacion = num1 * num2;

console.log("Suma:", suma);
console.log("Multiplicación:", multiplicacion);
console.log("Redondeado:", Math.round(multiplicacion));

3

let rol = "admin";

if (rol === "admin") console.log("Acceso total");
else if (rol === "user") console.log("Acceso limitado");
else if (rol === "guest") console.log("Inicia sesión para continuar");
else console.log("Rol no válido");

4

let numero = 7;
console.log(numero % 2 === 0 ? "Par" : "Impar");


5


let suma = 0;
for (let i = 1; i <= 20; i++) {
  console.log(i);
  suma += i;
}
console.log("Suma total:", suma);


7

let notas = [4.0, 3.5, 5.0, 2.8, 4.2];
let suma = 0;

for (let nota of notas) {
  suma += nota;
}
let promedio = suma / notas.length;
console.log("Promedio:", promedio);


8

let tecnologias = ["html", "css", "javascript", "react"];

for (let tech of tecnologias) {
  if (tech === "javascript") {
    console.log("¡Encontrado!");
    break;
  }
}


9

let frutas = ["manzana", "pera", "uva"];
frutas.splice(1, 0, "naranja");
console.log(frutas);


10

function saludar(nombre = "Visitante") {
  console.log(`Hola, ${nombre}`);
}

saludar();
saludar("Ana");


11

function puedeVotar(edad) {
  return edad >= 18;
}

console.log(puedeVotar(20)); // true
console.log(puedeVotar(15)); // false


12

const contarVocales = (texto) => {
  let contador = 0;
  for (let letra of texto.toLowerCase()) {
    if ("aeiou".includes(letra)) contador++;
  }
  return contador;
};

console.log(contarVocales("Programación"));


13

let numeros = [1, 2, 3, 4, 5, 6];
let resultado = numeros.map(n => n % 2 === 0 ? n * 2 : n);
console.log(resultado);


14

let nombres = ["ana", "luis", "pedro", "sol", "andres"];
let filtrados = nombres.filter(n => n.length > 4 && n.includes("a"));
console.log(filtrados);


15

let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  info() {
    return `${this.marca} ${this.modelo} (${this.año})`;
  }
};

console.log(coche.info());


16


let { marca, año } = { marca: "Toyota", modelo: "Corolla", año: 2020 };
console.log(marca, año);



17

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

18

let a = [1, 2, 3];
let b = [1, 2, 3];
console.log(a === b);


19

let a = [1, 2, 3];
let b = [4, 5, 6];
let combinado = [...a, ...b];
console.log(combinado);

20

console.log(Number("123"), typeof Number("123"));
console.log(String(123), typeof String(123));
console.log(Boolean(0), typeof Boolean(0));
console.log(Boolean(""), typeof Boolean(""));


21

const nombres = ["ana", "luis", "pedro"];
const mayus = nombres.map(n => n.toUpperCase());
console.log(mayus);


22

const palabras = ["sol", "montaña", "mar", "cielo"];
const largas = palabras.filter(p => p.length > 4);
console.log(largas);


23

const numeros = [3, 5, 7, 9, 11];
const encontrado = numeros.find(n => n === 7);
console.log(encontrado ? "Encontrado" : "No encontrado");


24

const valores = [10, 20, 30, 40];
const suma = valores.reduce((acc, val) => acc + val, 0);
console.log("Suma total:", suma);


25

const colores = ["rojo", "azul", "verde"];
colores.forEach(color => console.log(`Color: ${color}`));








