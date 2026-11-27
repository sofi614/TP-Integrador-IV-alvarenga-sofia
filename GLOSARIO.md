# Glosario

Crear un GLOSARIO.md con al menos 10 términos de los temas investigados. Cada término debe incluir una definición breve y clara, y un ejemplo simple en TypeScript.

## Symbol

Es un tipo primitivo que genera identificadores únicos, útil como clave de propiedades de un objeto.

```typescript
const clave: symbol = Symbol("clave");
const caja = { [clave]: "contenido reservado" };
console.log(caja[clave]);
```

## Unknown

Se parece a any porque acepta cualquier valor, pero obliga a verificar el tipo antes de usarlo. Es la alternativa segura a any.

```typescript
let valor: unknown = "buen día";
// valor.toUpperCase(); // Error: no se sabe qué tipo es
if (typeof valor === "string") {
  console.log(valor.toUpperCase()); // OK
}
```

## Never

Representa un valor que nunca se produce; se usa en funciones que lanzan un error o que nunca terminan.

```typescript
function abortar(motivo: string): never {
  throw new Error(motivo);
}
```

## Void

Es el tipo de retorno de una función que no devuelve ningún valor.

```typescript
function despedir(nombre: string): void {
  console.log(`Hasta luego ${nombre}`);
}
```

## Inferencia de tipos

TypeScript deduce el tipo a partir del valor asignado, sin necesidad de escribirlo.

```typescript
let provincia = "Chaco"; // TypeScript infiere: string
// provincia = 3; // Error: number no es asignable a string
```

## Genéricos

Permiten escribir código reutilizable en el que el tipo (<T>) se define recién al usarlo.

```typescript
function ultimo<T>(lista: T[]): T {
  return lista[lista.length - 1];
}
const n = ultimo([5, 15, 25]); // T = number
const s = ultimo(["x", "y"]); // T = string
```

## Restricción genérica (extends)

Limita los tipos que un genérico puede aceptar.

```typescript
function cantidad<T extends { length: number }>(x: T): number {
  return x.length;
}
console.log(cantidad("mate")); // 4
console.log(cantidad([1, 2, 3, 4, 5])); // 5
// cantidad(9); // Error: number no tiene length
```

## Encadenamiento opcional (?.)

Accede a una propiedad solo si el valor anterior existe; si es null o undefined, devuelve undefined en lugar de dar error.

```typescript
interface Cliente {
  nombre: string;
  domicilio?: { barrio: string };
}
const c: Cliente = { nombre: "Pedro" };
console.log(c.domicilio?.barrio); // undefined, sin error
```

## Asserts

Lanza un error si una condición no se cumple; si no lo lanza, TypeScript asume que se cumplió.

```typescript
function asegurarNumero(x: unknown): asserts x is number {
  if (typeof x !== "number") throw new Error("No es un number");
}

let v: unknown = 42;
asegurarNumero(v);
console.log(v.toFixed(2)); // v ya es number
```

## Clase abstracta

Es una clase que no se puede instanciar directamente y que obliga a sus subclases a implementar ciertos métodos.

```typescript
abstract class Forma {
  abstract perimetro(): number;
  describir(): void {
    console.log(`Perímetro: ${this.perimetro()}`);
  }
}

class Cuadrado extends Forma {
  constructor(private lado: number) {
    super();
  }
  perimetro(): number {
    return this.lado * 4;
  }
}

new Cuadrado(3).describir(); // Perímetro: 12
// new Forma(); // Error: es abstracta
```

## Implements

Obliga a una clase a cumplir con la estructura de una interfaz.

```typescript
interface Nadador {
  nadar(): void;
}

class Pez implements Nadador {
  nadar(): void {
    console.log("Nadando");
  }
}
```

## Override

Indica que un método reemplaza a uno de la clase padre; si ese método no existe en el padre, da error.

```typescript
class Vehiculo {
  sonido(): void {
    console.log("...");
  }
}

class Moto extends Vehiculo {
  override sonido(): void {
    console.log("Brum");
  }
}
```
