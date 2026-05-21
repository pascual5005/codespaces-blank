//arreglos
//un arreglo es una coleccion de elementos ordenados, delimitados por[]

//definir un archivo con super clase array
const arreglo1= new Array();
console.log(arreglo1);//[]

//definir un arreglo con tamaño especifico
const arreglo2= new Array(5);
console.log(arreglo2);//[epty * 5]

//definir un arreglo utilizando delimitador[]
const arreglo3=[];
console.log(arreglo3);//[]

//definir un arreglo con elementos iniciales(por defecto)
const arreglo4 = [1,2,3,4,5];
console.log(arreglo4);//[1,2,3,4,5]

//definir un arreglo con elementos de diferentes tipos
const arreglo5 =[1,'dos',true,null,undefined,{nombre:'juan'},[1,2,3]];
console.log(arreglo5);//[1,'dos',true,null,undefined,{nombre:'juan'},[1,2,3]];

//acceder a elementos de un arreglo
console.log(arreglo4[0]);
console.log(arreglo4[2]);
console.log(arreglo4[5]);
console.log(arreglo4[6]);
console.log(arreglo4[6][0]);

//identificar el tamaño de un arreglo usando la propiedad length
console.log(arreglo5.length);

//...metodos de insercion de lementos de un arreglo...
//push()- arregla un elemento al final del arreglo
arreglo4.push(6);
console.log(arreglo4);//[1,2,3,4,5,6]

//unshift()- agregar un elemento al inicio del arreglo 
arreglo4.unshift(0);
console.log(arreglo4);//[0,1,2,3,4,5,6]

//slpice()- agrega elementos en una pocicion especifica del arreglo
arreglo4.splice(3,0,'tres');
console.log(arreglo4);//[0,1,2,'tres',3,4,5,6]

//-----metodos de eliminacion de elementos de un arreglo----
//pop()- eleimina el ultimo elemento del arreglo
arreglo4.pop();
console.log(arreglo4);//[1,2,'tres',3,4,5,]

//elimina el primer elemento del arreglo
arreglo4.shift();
console.log(arreglo4);//[1,2,'tres',3,4,5]

//splice()- elimina elementos en una pocicion especifica del arreglo
arreglo4.splice(1,2);
console.log(arreglo4);//[1,2,3,4,5]

//modificar elementos de un arreglo
arreglo4[1]='dos';
console.log(arreglo4)//[1,'dos',3,4,5]



     
   
