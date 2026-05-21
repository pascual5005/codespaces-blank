//variables y constantes
/*
una variable es un espacio de memoria reservado que almacena un valor, este espacio de 
memoria tambien tiene clave asociada que permite recuperar el valor almacenado en este.
*/

//tipos de variables

// * global tienen acceso en todo contexto de la aplicacion 
var nombre = "daniel";
var edad= 46;
var cadado= true;

console.log(typeof(nombre));
console.log(typeof(edad));
console.log(typeof(casado));

// modificasion de la variable
nombre = "paulo";
console.log(nombre);

 var apellido = "vazquez";
 console.log(apellido);

 // variable local, existe en un contexto limitado
 let soltero = false;
 let estatura= 178;
  // modificacion de una variable local
  soltero = true;
  console.log(soltero);

  // constantes, en ambitos limitados pero son inmutables

  const curp= "xxww000111222";
  curp = "tttyyyuuu7766";

  // contexto o scope
  if(true) {
    let edad= 30;
    console.log(edad);
  }

  console.log(edad);