//objetos literales
//estan delimitados por llaves {}
 
//ejemplo de un objeto 

const persona ={
    nombre: "daniel",
    apellidoPaterno: "vazquez",
    apellidoMaterno: "mora",
    edad:46,
    domicilio:{
        calle:"de las azucenas",
        colonia:"gregorio ramos ",
        numeroExt:1227,
        cp:72340
    }

}
console.log(persona);

 //recuperando el contenido de los atributos
 console.log(persona.nombre,persona.edad);
 console.log(persona.domicilio.colonia);

 //modificar el contenido del objeto
 persona.edad=36;
 console.log(persona.edad);

 //agregar nuevo atributo a mi objeto
 persona.sexo="masculino";
 console.log(persona.sexo);

 //eliminar un atributo
 delete persona.apellidoMaterno;
 console.log(persona);

 //duplicando un objeto
 const persona2=persona;
 console.log(persona2);

 persona2.nombre="paulo";
 console.log(persona);//esto tambien cambia el nombre de persona,por que persona2 es una referencia al mismo objeto

 //para hacer una copia de un objeto, se puede usar el operador spread
 const persona3={...persona};//esto es una copia del objeto persona
 persona3.nombre="ana";
 console.log(persona3);