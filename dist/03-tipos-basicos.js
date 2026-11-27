// ¿Qué son los tipos string, number y boolean?
console.log("=======================================================================================");
// tipo de dato String
//comillas dobles
let nombre = "Lucía";
//comillas simples
let apellido = "Benítez";
//comillas invertidas o también backticks se utilizan para agregar una expresión junto lo que se quiera escribir textualmente.
//Expresión: produce un valor y puede escribirse donde se espere un valor.
console.log(`Hola, me llamó ${nombre}, mi apellido es ${apellido} y soy de Formosa.`);
/// tipo de dato Number
let edad = 22;
console.log(`La edad de ${nombre} es de ${edad} años.`);
/// tipo de dato Boolean
let trabajo = true;
console.log(`${nombre} tiene trabajo? ${trabajo}. Tiene ${edad} años y trabaja.`);
console.log("=======================================================================================");
// ¿Cómo se declara un array con tipo?
const series = [
    "Breaking Bad",
    " Dark",
    " The Last of Us",
    " Severance",
    " Arcane",
];
console.log(`Series por ver: ${series}.`);
console.log("=======================================================================================");
// ¿Qué es un tipo unión?
let alfajores;
alfajores = 12;
console.log(`tengo ${alfajores} alfajores :D.`);
alfajores = false;
console.log(`tengo ${alfajores} alfajores. Ya no tengo :(`);
console.log("=======================================================================================");
export {};
//# sourceMappingURL=03-tipos-basicos.js.map