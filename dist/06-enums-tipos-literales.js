// Tema 6: Enums y tipos literales
console.log("=======================================================================================");
// ¿Qué es un enum?
var Direccion;
(function (Direccion) {
    Direccion[Direccion["norte"] = 0] = "norte";
    Direccion[Direccion["sur"] = 1] = "sur";
    Direccion[Direccion["este"] = 2] = "este";
    Direccion[Direccion["oeste"] = 3] = "oeste";
})(Direccion || (Direccion = {}));
console.log(`Direccion.norte vale ${Direccion.norte}.`);
console.log(`Direccion.sur vale ${Direccion.sur}.`);
console.log(`Direccion.este vale ${Direccion.este}.`);
console.log(`Direccion.oeste vale ${Direccion.oeste}.`);
// Con inicializador, los siguientes continúan desde ese número
var Nivel;
(function (Nivel) {
    Nivel[Nivel["Bajo"] = 20] = "Bajo";
    Nivel[Nivel["Medio"] = 21] = "Medio";
    Nivel[Nivel["Alto"] = 22] = "Alto";
})(Nivel || (Nivel = {}));
console.log(`Nivel.Medio vale ${Nivel.Medio} y Nivel.Alto vale ${Nivel.Alto}.`);
// Enum basado en strings
var Rol;
(function (Rol) {
    Rol["Admin"] = "ADMIN";
    Rol["Usuario"] = "USUARIO";
    Rol["Invitado"] = "INVITADO";
})(Rol || (Rol = {}));
let miRol = Rol.Usuario;
console.log(`Mi rol es ${miRol}.`);
console.log("=======================================================================================");
// ¿Qué es un tipo literal?
let despedida = "chau";
console.log(`Despedida: ${despedida}.`);
let estadoSerie = "viendo";
console.log(`Estado de la serie: ${estadoSerie}.`);
let tirada = 2;
console.log(`Salió el número ${tirada} en el dado.`);
console.log("=======================================================================================");
// ¿En qué se parecen y en qué se diferencian?
var Color;
(function (Color) {
    Color["Azul"] = "AZUL";
    Color["Amarillo"] = "AMARILLO";
})(Color || (Color = {}));
let color1 = Color.Azul;
let color2 = "AZUL";
console.log(`Con enum: ${color1}. Con tipo literal: ${color2}.`);
console.log("Valores del enum Color:", Object.values(Color));
console.log("=======================================================================================");
// ¿En qué situaciones se puede usar cada uno?
// - Enum: para organizar constantes relacionadas y mejorar la legibilidad
var EstadoPedido;
(function (EstadoPedido) {
    EstadoPedido["Pendiente"] = "PENDIENTE";
    EstadoPedido["Enviado"] = "ENVIADO";
    EstadoPedido["Entregado"] = "ENTREGADO";
})(EstadoPedido || (EstadoPedido = {}));
function describirPedido(estado) {
    switch (estado) {
        case EstadoPedido.Pendiente:
            return "El pedido todavía no salió.";
        case EstadoPedido.Enviado:
            return "El pedido está en camino.";
        case EstadoPedido.Entregado:
            return "El pedido ya llegó.";
    }
}
console.log(describirPedido(EstadoPedido.Enviado));
function ejecutar(accion) {
    return `Ejecutando acción: ${accion}.`;
}
console.log(ejecutar("guardar"));
console.log(ejecutar("borrar"));
console.log("=======================================================================================");
export {};
//# sourceMappingURL=06-enums-tipos-literales.js.map