# Trabajo Integrador IV

Materia: Taller de Lenguaje de Programación II - Año: 2026

# Integrante del Proyecto

Sofia Alvarenga 

## Investigación en TypeScript

El objetivo es investigar los temas básicos de TypeScript utilizando el material de la cátedra y la
documentación oficial, comprobarlos con ejemplos simples.

## Consignas

## Tema 1: ¿Qué es TypeScript?

### ¿Qué es TypeScript y quién lo desarrolla?

TypeScript es un lenguaje de programación el cuál es un superconjunto de JavaScript y que expande sus capacidades añadiendo un tipado estático, clases y módulos. Fué desarrollado por Microsoft y se ha convertido en una herramienta fundamental en el desarrollo de aplicaciones modernas, ofreciendo una mayor seguridad y escabilidad en el código con el uso de funcionalidades avanzadas, evitando que los desarrolladores tengan que preocuparse por la compatibilidad, ya que su código es traspilado a una versión de JavaScript en la que si se pueda ejecutar.

### ¿Qué diferencias tiene con JavaScript?

JavaScript utiliza un sistem de tipado dinámico, sus variables pueden almacenar tipos de datos a lo largo de su ciclo de vida sin restricciones proporcionando flexibilidad pero dando lugar a posibles errores en su ejecución; mientras que TypeScript utiliza un sistema de tipado estático, permitiendo definitir de manera específica y precisa el tipo de cada variable, función y objeto haciendo que se puedan detectar los errores en tiempo de desarrollo reduciendo fallos en producción y favoreciendo la depuración del código.

### ¿Qué ventajas que ofrece?

- Verifica un programa en busca de errores antes de su ejecución, lo hace en función de los tipos de valores convirtiendolo en un verificador de tipos estático. Te hace hacer el código de manera más estructurada y reduce el riesgo de tener errores mejorando la legibilidad.
- Cuando se presentan los errores no para la ejecución, determina qué es un error y que no.
- Se compila a JavaScript estándar, por lo que el código escrito en TypeScript puede ejecutarse en cualquier navegador moderno o entorno que admita JavaScript.
- Permite definir tipos de datos personalizados creando interfaces o tipos de objetos que describen la estructura y las propiedades de los objetos permitiendo que sea mas estructurado y crear código reutilizable y extensible.
- Hace que el código sea más mantenible y escalable.
- Si el usuario tiene un tipo definido, el editor muestra todas las propiedades disponibles automáticamente.

### ¿Cuál es su versión actual?

Su versión actual o último lanzamiento estable fue el 8 de julio de 2026, llegando con actualizaciones en el compilador Go-native la cual envía compilaciones completamente estables, es 8-12 veces más rápido, nuevos controles de paralelismo que ofrecen mejoras en las tuberías de CI/CD (Garantiza que las actualizaciones se prueben, empaqueten y desplieguen de forma repetible y fiable). Se puede controlar el número de verificadores de tipo paralelos que tsgo emplea con un valor predeterminado de cuatro. La ajustación de este valor permite a los equipos optimizar la utilización de la CPU basándose en los nucleos de su servidor CI, asegurando el máximo rendimiento para el análisis de tipos. También tiene una versión reconstruida basada en Parcel. Todavía no existe una API programática estable por lo que las herramientas de incorporación de plantillas (Vue, Astro, Svelte, Angular) permanecen en 6.0 por ahora.

## Tema 2: Crear y ejecutar un proyecto.

### ¿Cómo se instala TypeScript en un proyecto?

Si se quiere utilizar TypeScript en un proyecto, para instalarlo tiene como único requisito tener instalado en la computadora nodejs y su administrador de paquetes(npm). Cuando nos referimos a instalar TS de hecho hacemos referencia a su compilador llamado tsc. Este se encarga de convertir el código de TypeScript a JavaScript con la versión ECMAScript compatible que deseemos. Tiene dos formas de instalación, la global y la local. Se recomienda la instalación local ya que cualquiera que clone el proyecto y ejecute npm install obtiene exacmente la misma versión mientras que la global se instala unicamente para la computadora en uso, no queda registrado en el package.json del proyecto y esa version instalada se utiliza para todos los proyectos.

### - Instalación local

```bash
npm i -D typescript
```

-D es la abreviatura de --save-dev, indica que es una herramienta de desarrollo, no algo que el programa necesita para funcionar. Es decir es algo que solo se necesita durante las fases de desarrollo, prueba y compilación del proyecto y por lo general no son necesarias para que se ejecute la versión final de la producción.

### - Cómo se ejecuta

```bash
npx tsc
```

Se puede ejecutar con el npx tsc o también con:

```bash
npm run build
```

### - Instalación global

```bash
npm install -g typescript
```

Te da acceso rapido a cualquier proyecto o directorio y es útil para probar comando, aprender o para scripts puntales pero puede desviarse de la versión que espera el proyecto que estás haciendo, tener problemas con el trabajo en equipo por tener diferentes versiones globales, etc.

### - Cómo se ejecuta

```bash
tsc
```

Si hay una instalación global y una local, tsc a secas ejecuta la global y npx tsc la local. Se puede comparar con tsc -v y npx tsc -v.

### ¿Para qué sirve el archivo tsconfig.json?

El tsconfig.json archivo es el corazón de cada proyecto TypeScript, es el compilador TypeScript cómo procesar su código, que archivos incluir y qué funciones habilitar o deshabilitar. Una buena configuración tsconfig.json garantiza una experiencia de desarrollador fluida y compilaciones confiables. Sin este archivo, TypeScript utilizará la configuración predeterminada, que podría no alinearse con las necesidades de su proyecto. Al personalizar este archivo, puede controlar todo, desde la versión de JavaScript de destino hasta estrictas reglas de verificación de tipos. Al comprender sus opciones y personalizarlas según las necesidades del proyecto puede mejorar considerablemente el flujo de trabajo de desarrollo, detectar errores de forma temprana y garantizar que el código este optimizado para la producción.

### ¿Qué hace el comando tsc?

Tsc Es el compilador TypeScript el cual convierte los .ts en .js, Node.js y navegadores no pueden ejecutar asi solo el TypeScript directamente ya que solo solo reconocen JavaScript, por lo que al tener ambos lo pueden correr sin problemas. El tsc actúa como un puente entre lo que escribes y lo que realmente funciona, encuentra problemas antes de que el código de ejecute, como un corrector ortográfico que produce una salida JS limpia.

### ¿Qué diferencia hay entre ejecutar un archivo con tsc, tsx y node?

### - Tsc:

Un archivo TypeScript no puede ejecutar por sus anotaciones de tipo los cuales no pueden ser comprendidos por los navegadores y los motores de JavaScript, tsc lo que hace es quitar antes los tipos, comprueba los tipos de todos los archivos y después escribe los archivos .js en dist.

### - Tsx:

tsx ejecuta un archivo typeScript en un solo paso, sin configuración y sin restricciones de sintaxis. Solo quita los tipos (con esbuild) y ejecuta el resultado, así que arranca rápido y nunca informa de errores de tipo.

### - Node:

Node elimina las anotaciones de tipo, sustituyéndolas por espacios para que los números de línea de las trazas de error sigan coincidiendo, y ejecuta lo que queda. No comprueba tipos, ignora tsconfig.json y rechaza la sintaxis que necesita generar código, como enum, namespace con código de ejecución y las parameter properties.

## Tema 3: Tipos básicos

### ¿Qué son los tipos string, number y boolean?

Los tipos string, number y boolean son los tipos más básicos en TypeScript, denominados primitivos. Se encuentran en los componentes básicos para poder definir los tipos durante el tiempo de diseño del proyecto, lo que ayuda a evitar los errores en la ejecución y código.

### - String

Representa los datos que son del tipo texto, cuando se quiere utilizar un valor de este tipo se usan comillas simples ('), comillas dobles (") o comillas invertidas (`) para envolverlo.

### - Number

Representa tanto números enteros como números de punto flotante. TypeScript utiliza el mismo tipo de número para todos los valores numéricos, en la mayoría de lenguajes se dividen los números enteros y los de punto flotante en distintos tipos de datos siendo TS la excepción a esto.

### - Boolean

Representa valores verdaderos/falsos es un tipo de dato lógico, se utilizan en las condiciones complejas o comparaciones. También estan los operadores booleanos, operadores AND, OR y NOT junto con el boolean, los cuales sirven para tomar decisiones más completas.

### ¿Cómo se declara un array con tipo?

Para declarar un array se utilizan las palabras clave let, const o var seguidas de un nombre de una variable y la especificación del tipo de datos, esta ultimase realiza después de escribir dos puntos y define qué tipo de datos deben tener los elementos en el array, los cuales se colocaran dentro de corchetes separado por comas.

```typescript
const variableName: datatype[] = [element1, element2, ...];
```

### ¿Qué es un tipo unión?

Un tipo de unión es cuando se le quiere indicar a una variable que puede ser cierto tipo de dato u otro, para declararlo se utiliza el operador OR "|" entre los tipos que se quieren combinar.

```typescript
let valor: number | string;

valor = 42; // Correcto.
valor = "texto"; // También es correcto.

valor = true; // Daría error al ser booleano.
```

Si se le agregará otro valor como booleano no se podría debido a que no fue asignado en la variable valor ese tipo de dato, solo permitirá los que estan definidos que serían number o string.

### ¿Por qué se recomienda evitar any?

El any es un tipo de dato que indica que la variable puede ser de cualquier tipo. No se recomienda usarlo debido a la inseguridad que este puede arraigar con su uso en un proyecto, no es posible hacer comprobaciones antes de usarlo, sobre todo desactiva la comprobación de tipos para ese tipo de datos y todo lo que toca. Del porqué any es capaz de desactivar la comprobación de tipos para ella es causado a que se expone a problemas que son difíciles de rastrear y depurar, más aún cuando el código se implementa en producción. Puede estar como método para llamar a una propiedad, en funciones o en operadores aritmeticos y de comparación. TypeScript te permite hacer cualquier cosa con él sin una restricción, lo cuál puede generar errores cuando se ejecuta el código, debido a que no se detecta nada al compilar por el any.

```typescript
function getFirstChar(value: any): string {
  return value[0]; // TypeScript is fine with this
}

getFirstChar(123);
// No compile error
// But at runtime: 1 (not a crash here, but wrong behavior)

getFirstChar(null);
// No compile error
// Crashes at runtime: Cannot read properties of null
```

También cuando se les asigna un valor any a otra variable, está se convierte en any, lo cuál permite que se pueda expandir a otras variables de modo que puede ser un problema sabiendo que un any puede ser cualquier tipo.

```typescript
let raw: any = getData();

let name = raw.name; // name is now any
let age = raw.age; // age is now any
let city = raw.address.city; // city is now any

// TypeScript checks none of these
age.toUpperCase(); // No error — but crashes at runtime if age is a number
```

Por otra parte, las herramientas que te ofrece TS no funcionan cuando una variable es any, pierdes parte de los beneficios como el autocompletar, sugerencias flotantes y refactorización de su editor. En si, el any es una propiedad la cuál arruina los principales beneficios que te da typeScript con su uso, no es de menos sus efectos negativos, son importantes ya que hace que se pierda la seguridad de tipos, provoca menor claridad en el código y dificultades de mantenimiento a medida que el proyecto crece.

## Tema 4: Funciones

### ¿Cómo se indican los tipos de los parámetros?

Para indicar los tipos de los parámetros de una función se utiliza la sintaxis de dos puntos (:) inmediatamente después del nombre de cada parámetro. También después de los paréntesis de la lista de argumentos para definir el tipo de retorno van los esos dos puntos.

```typescript
function calcularIva(precio: number): number {
  return precio * 0.21;
}
```

En el ejemplo "precio: number" hace que la función solo acepte valores numéricos como argumento mientras que el "): number" garantiza que la función obligatoriamente debe devolver un valor del tipo numérico mediante la clave return.

### ¿Cómo se indica el tipo de retorno?

Para indicar el tipo de retorno de una función en TypeScript, se coloca dos puntos (:) seguidos del tipo deseado inmediatamente después de los paréntesis de los parámetros y antes de la llave de apertura del cuerpo de la función.

```typescript
function nombreFuncion(parametros): TipoDeRetorno {
  return valor;
}
```

### ¿Qué es un parámetro opcional?

Un parámetro opcional es aquel que se le añade un signo de interrogación(?) justo después de su nombre, antes de los dos puntos que definen su tipo.

```typescript
function construirNombre(nombre: string, apellido?: string): string {
  if (apellido) {
    return `${nombre} ${apellido}`;
  }
  return nombre;
}

let usuario1 = construirNombre("Carlos", "Santana"); // Válido
let usuario2 = construirNombre("Ana"); // Válido
```

Cuando marcas un parámetro como opcional, ts cambia automáticamente su tipo interno añadiéndole un tipo de unión con undefined.

### ¿Qué es un parámetro por defecto?

Un párametro por defecto es el que tiene un valor predeterminado en caso de que el usuario no lo provea, se le puede asignar dicho valor directamente en la declaración de la función utilizando el operador "=".

```typescript
function calcularDescuento(precio: number, porcentaje: number = 10): number {
  return precio - precio * (porcentaje / 100);
}

console.log(calcularDescuento(100)); // Retorna 90 (usa el 10 por defecto)
console.log(calcularDescuento(100, 20)); // Retorna 80 (reemplaza el valor por defecto)
```

## Tema 5: Interfaces y type

### ¿Qué es una interfaz y para qué sirve?

En TypeScript una interfaz pone nombre a la forma de un objeto: las propiedades que debe tener y el tipo de cada una, es una herramienta que sirve para definir estructuras de datos personalizadas. Una vez declarada, usas el nombre como tipo, y el compilador comprueba contra ella cada objeto que pasas, devuelves o asignas. En su sintaxis la palabra clave es interface, un nombre (en PascalCase por convención) y un cuerpo con los miembros se pueden separar con punto y coma, con comas o simplemente con saltos de línea; el punto y coma es el estilo habitual.

```typescript
interface User {
  id: number;
  name: string;
  email?: string; // optional
}

function describe(user: User): string {
  return `#${user.id} ${user.name} <${user.email ?? "no email"}>`;
}

const ada: User = { id: 1, name: "Ada Lovelace", email: "ada@example.com" };

console.log(describe(ada)); // #1 Ada Lovelace <ada@example.com>
console.log(describe({ id: 2, name: "Alan Turing" })); // #2 Alan Turing <no email>

// @ts-expect-error: Property 'name' is missing in type '{ id: number; }' but required in type 'User'.
describe({ id: 3 });
```

### ¿Qué es un type?

Un type es una forma de definir un alias para un tipo existente o crear un nuevo tipo a partir de una combinación de otros tipos, lo cual permite reutilizar tipos existentes o crear nuevos tipos basados en composiciones, uniones, intersecciones u otras operaciones con tipos.

```typescript
type Coordenada = {
  x: number;
  y: number;
};

type Punto = Coordenada & { color: string };

let punto: Punto = { x: 10, y: 20, color: "rojo" };
```

### ¿Cómo se declara una propiedad opcional?

Se puede definir una propiedad opcional en una interfaz, en una clase, en un objeto o en un tipo utilizando el modificador "?" despuúes del nombre de la propiedad.

### - En una interfaz:

```typescript
interface Usuario {
  nombre: string;
  email?: string; // Propiedad opcional
}
```

### - En Type:

```typescript
type Config = {
  apiUrl: string;
  timeout?: number; // Propiedad opcional
};
```

### - En una clase:

```typescript
class Persona {
  nombre: string;
  apellido?: string; // Propiedad opcional
}
```

### - En un objeto literal:

```typescript
let user: { name: string; age?: number } = { name: "John" };
```

### ¿Cuándo conviene usar cada uno?

### - Interfaz

Conviene usar una interfaz para definir objetos y cuando se necesite una hacer algo de manera extensa y clara con clases y estructuras orientadas a objetos.

### - Type

Conviene usar para nombrar las cosas que la interfaz no puede como uniones, tuplas, tipos calculados.

### - Propiedad opcional

Una propiedad opcional conviene usar cuando no es necesario asignar un valor cuando se crea una instancia de un objeto.

## Tema 6: Enums y tipos literales

### ¿Qué es un enum?

Un enum es una característica de TypeScript que le permite definir un conjunto de constantes con nombre, ya sean numbers o basadas en strings. De forma predeterminada es del tipo number y se incrementan automáticamente desde cero si no se propociona ningun inicializador.

```typescript
enum Direction {
  arriba,
  abajo,
  izquierda,
  derecha,
}
```

### ¿Qué es un tipo literal?

Un tipo literal es lo que nos permite ser mucho más precisos al definir los valores de una variable que puede tomar. En lugar de usar tipos generales como boolean, number o string, aceptan un rango amplio de valores, los tipos literales restringen una variable a un único valor específico dentro de esos tipos.

### ¿En qué se parecen y en qué se diferencian?

Los dos sirven para restringir los valores que puede tomar una variable o parámetro y el compilador marca error si salis de ellos, ambos mejoran la legibilidad y evitan errores para usar valores inválidos o mal escritos. De acuerdo con sus diferencias es que enum es una colección de valores con nombre mientras que el tipo literal es un valor suelto usado como tipo y solo son información para el compilador a diferencia de un enum que existen en tiempo de ejecución.

### ¿En qué situaciones se puede usar cada uno?

Un enum se puede utilizar para organizar valores constantes y mejorar la legibilidad, para tener un conjunto de valores fijos relacionados, especialmente cuando se requieren constantes de tipo number o basadas en strings. Mientras que un tipo literal se puede utilizar en casos donde se quiera restringuir una variable o parámetro para que TypeScript solo verifique que se usen valores válidos para identificar las acciones, evitando errores comunes y facilitando el mantenimiento del código.

