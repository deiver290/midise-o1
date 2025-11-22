let coche = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2020,
  info() {
    return `${this.marca} ${this.modelo} (${this.año})`;
  }
};

console.log(coche.info());
