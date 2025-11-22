function puedeVotar(edad) {
  return edad >= 18;
}

console.log(puedeVotar(20)); // true
console.log(puedeVotar(15)); // false
