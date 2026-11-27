// Tema 6: Enums y tipos literales

console.log(
  "=======================================================================================",
);

// ¿Qué es un enum?
enum Direccion {
  norte,
  sur,
  este,
  oeste,
}

console.log(`Direccion.norte vale ${Direccion.norte}.`);
console.log(`Direccion.sur vale ${Direccion.sur}.`);
console.log(`Direccion.este vale ${Direccion.este}.`);
console.log(`Direccion.oeste vale ${Direccion.oeste}.`);

// Con inicializador, los siguientes continúan desde ese número
enum Nivel {
  Bajo = 20,
  Medio,
  Alto,
}

console.log(`Nivel.Medio vale ${Nivel.Medio} y Nivel.Alto vale ${Nivel.Alto}.`);

// Enum basado en strings
enum Rol {
  Admin = "ADMIN",
  Usuario = "USUARIO",
  Invitado = "INVITADO",
}

let miRol: Rol = Rol.Usuario;
console.log(`Mi rol es ${miRol}.`);

console.log(
  "=======================================================================================",
);

// ¿Qué es un tipo literal?

let despedida: "chau" = "chau";
console.log(`Despedida: ${despedida}.`);

// Combinados con una unión (|) permiten definir un conjunto de valores válidos
type Estado = "pendiente" | "viendo" | "terminada";

let estadoSerie: Estado = "viendo";
console.log(`Estado de la serie: ${estadoSerie}.`);

// También existen literales numéricos y booleanos
type Dado = 1 | 2 | 3 | 4 | 5 | 6;
let tirada: Dado = 2;
console.log(`Salió el número ${tirada} en el dado.`);

console.log(
  "=======================================================================================",
);

// ¿En qué se parecen y en qué se diferencian?

enum Color {
  Azul = "AZUL",
  Amarillo = "AMARILLO",
}
type ColorLiteral = "AZUL" | "AMARILLO";

let color1: Color = Color.Azul;
let color2: ColorLiteral = "AZUL";

console.log(`Con enum: ${color1}. Con tipo literal: ${color2}.`);

console.log("Valores del enum Color:", Object.values(Color));

console.log(
  "=======================================================================================",
);

// ¿En qué situaciones se puede usar cada uno?

// - Enum: para organizar constantes relacionadas y mejorar la legibilidad
enum EstadoPedido {
  Pendiente = "PENDIENTE",
  Enviado = "ENVIADO",
  Entregado = "ENTREGADO",
}

function describirPedido(estado: EstadoPedido): string {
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

// - Tipo literal: para restringir una variable o parámetro a valores válidos,
type Accion = "guardar" | "modificar" | "borrar";

function ejecutar(accion: Accion): string {
  return `Ejecutando acción: ${accion}.`;
}

console.log(ejecutar("guardar"));
console.log(ejecutar("borrar"));

console.log(
  "=======================================================================================",
);
