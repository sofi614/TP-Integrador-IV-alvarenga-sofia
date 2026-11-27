//¿Cómo se indican los tipos de los parámetros?
console.log("=======================================================================================");
function calcularAreaTriangulo(base, altura) {
    return (base * altura) / 2;
}
console.log(`El área del triángulo es: ${calcularAreaTriangulo(6, 4)}`);
console.log("=======================================================================================");
//¿Cómo se indica el tipo de retorno?
function puedeVotar(edad) {
    return edad >= 16;
}
console.log(`¿Con 20 años puede votar? ${puedeVotar(20)}`);
console.log(`¿Con 14 años puede votar? ${puedeVotar(14)}`);
console.log("=======================================================================================");
// ¿Qué es un parámetro opcional?
function saludar(nombre, titulo) {
    if (titulo) {
        return `Hola, ${titulo} ${nombre}`;
    }
    return `Hola, ${nombre}`;
}
console.log(saludar("Marta", "Dra."));
console.log(saludar("Marta"));
console.log("=======================================================================================");
// ¿Qué es un parámetro por defecto?
function calcularPrecioConPropina(precio, propina = 300) {
    return precio + propina;
}
console.log(`Con propina por defecto: $${calcularPrecioConPropina(2000)}`);
console.log(`Con propina de 150: $${calcularPrecioConPropina(2000, 150)}`);
console.log("=======================================================================================");
export {};
//# sourceMappingURL=04-funciones.js.map