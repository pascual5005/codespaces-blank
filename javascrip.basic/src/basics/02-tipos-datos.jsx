// tipos de datos

/*
javascript cuenta con dos familias de tipos de datos:
 datos primitivos
 -no primitivos o compuestos (estructuras de datos)
 */

 // datos primitivos
 //numeros
 let entero = 50;
 let flotante = 1.57;
 // booleanos
 let verdadero= true;
 let falso= false;
 // cadenas o strings
 let nombre= "daniel vazquez";
 //-nulos
 let vacio= null;
 //- indefinidos
 let indefinidos= undefined;
 //-simbolo
 let simbolo=Symbol();

 console.log("-----tipos de datos primitivos----")
 console.log(typeof(entero));
 console.log(typeof(verdadero));
 console.log(typeof(nombre));
 console.log(typeof(vacio));
 console.log(typeof(indefinido));
 console.log(typeof(simbolo));

 //datos no primitivos y compuestos
 //- objetos
 let persona ={
  nombre: "daniel",
  edad:46,
  casado:true
 };

 //- arreglos o arrays
 let numeros = [1,2,3,4,5];
 let nombres = ["daniel","paulo","ana"];
 console.log("-------tipos de datos no primitivos------");
 console.log(typeof(persona));
 console.log(typeof(numeros));

 //concatenacion de cadenas, union de cadenas 
 let nombrePila = "daniel";
 let apellidoPaterno = "vazquez";
 let apellidoMaterno = "garcia";
 
 let nombreCompleto = nombrePila +""+apellidoPaterno+""+apellidoMaterno;
 console.log(nombreCompleto);

 //concatenacion con cadenas de formato
 let nombreCompleto2= ´$nombrePila}${apellidoPaterno}${apellidoMaterno}´;
 console.log(nombreCompleto2);
 