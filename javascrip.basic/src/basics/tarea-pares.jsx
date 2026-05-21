// tarea de arreglos "pares"

//  Arreglo "pares" con 10 números pares
const pares = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

//  Copia del arreglo "pares" llamado "numeros"
const numeros = [...pares];

//  Agrega 3 numeros mas al final de "numeros"
numeros.push(22, 24, 26);

//  Copia del arreglo "numeros" llamado "impares"
const impares = [...numeros];

//  Borra el contenido de "impares" y agrega 3 numeros impares
impares.splice(0, impares.length); 
impares.push(3, 7, 11);

//  Nuevo arreglo "todos" que contiene "pares" e "impares" usando spread
const todos = [...pares, ...impares];

// Mostramos los resultados en la consola del navegador
console.log("Pares:", pares);
console.log("Números:", numeros);
console.log("Impares:", impares);
console.log("Todos:", todos);

     
   
