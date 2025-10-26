/*
TAREA 2 – PROGRAMACIÓN CON OBJETOS
Objetivo general
● Aplicar estructuras de programación y ciclos en la manipulación de objetos.
● Desarrollar la lógica de iteración, filtrado y procesamiento de propiedades.
● Comprender cómo analizar, recorrer y transformar colecciones de objetos.
*/
//Bloque 1: Ejercicios con Objetos Simples
/* 1. Contar caracteres del nombre de un empleado
Descripción:
Dado un objeto empleado con las propiedades nombre y edad, contar cuántos caracteres tiene su nombre.
Entrada:
empleado = {"nombre": "Ana", "edad": 25}
Proceso:
● Acceder a empleado["nombre"].
● Usar len() para obtener la longitud del nombre.
Salida:
El nombre 'Ana' tiene 3 caracteres.
*/
function longitud(empleado){
    lon = 0
    for (i=0; i<empleado.length; i++){
        lon++
    }
    return lon 
}
function activador(empleado){
    lon = longitud(empleado.nombre)
    console.log("La longitud del nombre '"+empleado.nombre+"' es de "+ lon + " caracteres")
}
// activador({nombre:"Ana",edad:25})


/*2. Contar apariciones de una vocal en el nombre de un producto
Descripción:
Dado un objeto producto con propiedad nombre, contar cuántas veces aparece una vocal específica.
Entrada:
producto = {"nombre": "Programador", "precio": 100}
vocal = "o"
Proceso:
● Recorrer el string producto["nombre"].
● Contar las veces que coincide con la vocal.
Salida:
La vocal 'o' aparece 3 veces en 'Programador'.
*/
function buscarvocal(producto,vocal){
    vecesvocal = 0
    for (i=0; i<producto.length; i++){
        if (producto[i].toLowerCase() === vocal){
            vecesvocal++
        }
    }
    return vecesvocal
}
function activador2(producto,vocal){
    vecesvocal = buscarvocal(producto.nombre,vocal)
    console.log("la vocal '"+vocal+"' aparece "+vecesvocal+" veces en '"+producto.nombre+"'")
}
// activador2({nombre:"Programador",precio:100},"o")

/*3. Invertir el nombre de una persona
Descripción:
Dado un objeto persona, invertir los caracteres de su nombre.
Entrada:
persona = {"nombre": "Carlos", "edad": 30}
Proceso:
● Usar slicing: persona["nombre"][::-1].
Salida:
Nombre invertido: solraC
*/
function invertir(persona){
    palabrainvertida = ""
    long = longitud(persona)
    for (i=long-1; i >= 0; i--){
        palabrainvertida= palabrainvertida + persona[i]
    }
    return palabrainvertida
}
function activador3 (persona){
    palabrainvertida = invertir(persona.nombre)
    console.log("nombre invertido: "+palabrainvertida)
}
// activador3({nombre:"Carlos",edad:30})

/*4. Comparar longitudes de nombres entre dos empleados
Descripción:
Dado dos objetos empleados, determinar cuál tiene el nombre más largo.
Entrada:
empleado1 = {"nombre": "María", "edad": 28}
empleado2 = {"nombre": "Guillermo", "edad": 35}
Proceso:
● Comparar len(empleado1["nombre"]) y len(empleado2["nombre"]).
Salida:
El empleado con el nombre más largo es 'Guillermo' (9 letras).
*/
function compararlongitudes(empleado1,empleado2){
    long1 = longitud(empleado1.nombre)
    long2 = longitud(empleado2.nombre)

    if (long1 > long2){
        console.log("el empleado con el nombre mas largo es '"+empleado1.nombre+"' ("+long1+" letras)")
    }else{
        console.log("el empleado con el nombre mas largo es '"+empleado2.nombre+"' ("+long2+" letras)")
    }
}
// compararlongitudes({nombre: "María", edad: 28},{nombre: "Guillermo", edad: 35})

/*5. Obtener iniciales del cargo de un empleado
Descripción:
Dado un objeto con el cargo de un empleado, obtener sus iniciales.
Entrada:
empleado = {"cargo": "Director General Académico"}
Proceso:
● Dividir el texto en palabras (split()).
● Tomar la primera letra de cada palabra y concatenar con puntos.
Salida:
D.G.A.
*/
function iniciales(empleado){
    palabra = empleado.toUpperCase().split(" ")
    suma = ""
    for(i=0; i<palabra.length;i++){
        letra = palabra[i]
        suma = suma + letra[0]+"."
    }
    return suma
}
function activador4(empleado){
    empleado.cargo
    suma = iniciales(empleado.cargo)
    console.log(empleado.cargo +" -> "+suma)
}
// activador4({cargo: "Director General Académico"})

//===================================================================================================
// Bloque 2: Objetos en Listas (versión con arreglos de objetos)
/*1. Contar caracteres en nombres de varios empleados
Entrada:
empleados = [
    {"nombre": "Ana", "edad": 22},
    {"nombre": "Santiago", "edad": 30},
    {"nombre": "Rosa", "edad": 27}
]
Proceso:
Recorrer la lista.
Mostrar len(e["nombre"]) para cada empleado.
Salida:
Ana → 3 caracteres  
Santiago → 8 caracteres  
Rosa → 4 caracteres
*/
function longitud2(empleados){
    for (c=0; c<empleados.length; c++){
        lon = longitud(empleados[c].nombre)
        console.log(empleados[c].nombre+" -> "+lon)
    }
}
// longitud2([{nombre: "Ana", edad: 22},{nombre: "Santiago", edad: 30},{nombre: "Rosa", edad: 27}])

/*2. Contar vocales en nombres de empleados
Entrada:
empleados = [
    {"nombre": "Andrea"},
    {"nombre": "Marcos"},
    {"nombre": "Lucía"}
]
vocal = "a"
Proceso:
Recorrer los objetos.
Contar la vocal en cada nombre.
Salida:
Andrea → 2 veces 'a'  
Marcos → 1 vez 'a'  
Lucía → 0 veces 'a'
*/
function buscarvocal2(empleados,vocal){
    for (c=0; c<empleados.length; c++){
        resultado = buscarvocal(empleados[c].nombre,vocal)
        console.log(empleados[c].nombre+" -> "+resultado+" veces "+vocal)       
    }
}
// buscarvocal2([{nombre: "Andrea"},{nombre: "Marcos"},{nombre: "Lucía"}],"a")

/*3. Invertir los nombres de empleados
Entrada:
empleados = [
    {"nombre": "Luis"},
    {"nombre": "Carmen"},
    {"nombre": "Pedro"}
]
Proceso:
Para cada empleado, invertir el texto del nombre.
Salida:
Luis → siuL  
Carmen → nemraC  
Pedro → ordeP
*/
function invertir2(empleados){
    for(c=0;c<empleados.length;c++){
        palabrainvertida = invertir(empleados[c].nombre)
        console.log("nombre invertido: "+palabrainvertida)
    }   
}
// invertir2( [{nombre: "Luis"},{nombre: "Carmen"},{nombre: "Pedro"}])

/*4. Comparar longitudes de ciudades de residencia
Entrada:
empleados = [
{nombre: "Carlos", ciudad: "Milagro"},
{nombre: "Andrea", ciudad: "Guayaquil"},
{nombre: "José", ciudad: "Quito"}
]
Proceso:
 Analizar la propiedad ciudad.
 Determinar cuál tiene más caracteres.
Salida:
La ciudad con más letras es "Guayaquil" (9 letras).
*/
function compararlongitudes2(empleados){
    long1 = longitud(empleados[0].ciudad)
    long2 = longitud(empleados[1].ciudad)
    long3 = longitud(empleados[2].ciudad)

    if (long1 > long2 && long1 > long3){
        console.log("el empleado con el nombre mas largo es '"+empleados[0].ciudad+"' ("+long1+" letras)")
    }else if(long2 > long1 && long2 > long3){
        console.log("el empleado con el nombre mas largo es '"+empleados[1].ciudad+"' ("+long2+" letras)")
    }else{
        console.log("el empleado con el nombre mas largo es '"+empleados[2].ciudad+"' ("+long3+" letras)")
    }
}
// compararlongitudes2([{nombre: "Carlos", ciudad: "Milagro"},{nombre: "Andrea", ciudad: "Guayaquil"},{nombre: "José", ciudad: "Quito"}])

/*5. Obtener iniciales de cargos de varios empleados
Entrada:
empleados = [
{cargo: "Director General Académico"},
{cargo: "Jefe de Laboratorio"},
{cargo: "Asistente Administrativo"}
]
Proceso:
 Dividir cargo en palabras.
 Tomar la inicial de cada palabra.
Salida:
Director General Académico → D.G.A.
Jefe de Laboratorio → J.D.L.
Asistente Administrativo → A.A.
*/
function iniciales2(empleados){
    for(c=0; c<empleados.length; c++){
        suma = iniciales(empleados[c].cargo)
        console.log(empleados[c].cargo +" -> "+suma)
    }
}
// iniciales2([{cargo: "Director General Académico"},{cargo: "Jefe de Laboratorio"},{cargo: "Asistente Administrativo"}])

//====================================================================================================================================
//Bloque 3: Ejercicios numéricos aplicados a objetos
/*1. Promedio de calificaciones mayores a 70 (en empleados)
Descripción:
Dado un conjunto de objetos empleados con notas, calcular el promedio de quienes tienen nota ≥ 70.
Entrada:
empleados = [
{"nombre": "Ana", "nota": 65},
{"nombre": "Luis", "nota": 80},
{"nombre": "Carla", "nota": 90},
{"nombre": "José", "nota": 50},
{"nombre": "Marta", "nota": 75}
]
Proceso:
● Recorrer empleados.
● Sumar notas ≥ 70 y contarlas.
● Calcular el promedio.
Salida:
Promedio de notas ≥ 70: 81.67
*/
function promedio (empleados){
    suma = 0
    conteo = 0
    for(i=0; i<empleados.length; i++){
        if(empleados[i].nota >= 70){
            conteo++
            suma = suma + empleados[i].nota
        }
    }
    pro = suma/conteo
    console.log("Promedio de notas >= 70: "+pro.toFixed(2))
}
// promedio([{nombre: "Ana", nota: 65},{nombre: "Luis", nota: 80},{nombre: "Carla", nota: 90},{nombre: "José", nota: 50},{nombre: "Marta", nota: 75}])

/*2. Contar empleados con edad negativa o inválida
Descripción:
Detectar si hay edades erróneas (negativas o nulas) en una lista de empleados.
Entrada:
empleados = [
{"nombre": "Ana", "edad": 22},
{"nombre": "Luis", "edad": -5},
{"nombre": "Carla", "edad": 0}
]
Proceso:
● Contar edades ≤ 0.
Salida:
Cantidad de edades inválidas: 2
*/
function contarempleados(empleados){
    invalida = 0
    for(i=0; i<empleados.length; i++){
        if(empleados[i].edad <= 0){
            invalida++
        }
    }
    console.log("Cantidad de edades invalidas: "+invalida)
}
// contarempleados([
// {nombre: "Ana", edad: 22},
// {nombre: "Luis", edad: -5},
// {nombre: "Carla", edad: 0}
// ])

/*3. Promedio de edad: mayores vs menores de edad
Entrada:
empleados = [
{"nombre": "Ana", "edad": 17},
{"nombre": "Luis", "edad": 20},
{"nombre": "Carla", "edad": 35},
{"nombre": "José", "edad": 15},
{"nombre": "Marta", "edad": 18}
]
Proceso:
● Separar mayores (≥ 18) y menores (< 18).
● Calcular promedios respectivos.
Salida:
Promedio de mayores: 24.33
Promedio de menores: 16.00
*/
function promayorymenor(empleados){
    sumamayor = 0, conteomayor = 0
    sumamenor = 0, conteomenor = 0
    for(i=0;i<empleados.length;i++){
        if(empleados[i].edad >= 18){
            sumamayor=sumamayor+empleados[i].edad
            conteomayor++
        }else{
            sumamenor= sumamenor+empleados[i].edad
            conteomenor++
        }
    }
    pro1 = sumamayor/conteomayor
    pro2 = sumamenor/conteomenor
    console.log("Promedio de mayores:"+pro1.toFixed(2))
    console.log("Promedio de menores:"+pro2.toFixed(2))
}
// promayorymenor([
// {nombre: "Ana", edad: 17},
// {nombre: "Luis", edad: 20},
// {nombre: "Carla", edad: 35},
// {nombre: "José", edad: 15},
// {nombre: "Marta", edad: 18}
// ])

/*4. Mostrar la tabla de multiplicar del salario
Descripción:
Mostrar la tabla de multiplicar (1 al 10) del salario de un empleado.
Entrada:
empleado = {"nombre": "Luis", "salario": 300}
Proceso:
● Ciclo de 1 a 10.
● Mostrar salario × i.
Salida:
Tabla del salario (300):
300, 600, 900, 1200, 1500, 1800, 2100, 2400, 2700, 3000
*/
function tablamultiplicar(empleado){
    suma = 0
    for(i=1; i<=10; i++){
        multi = empleado.salario * i
        suma=suma + multi + " , "
    }
    console.log("Tabla del salario ("+empleado.salario+"):")
    console.log(suma)

}
// tablamultiplicar({nombre: "Luis", salario: 300})

/*5. Promedio de salarios pares e impares
Entrada:
empleados = [
{"nombre": "Ana", "salario": 450},
{"nombre": "Luis", "salario": 500},
{"nombre": "Carla", "salario": 625},
{"nombre": "José", "salario": 800},
{"nombre": "Marta", "salario": 705}
]
Proceso:
● Clasificar salarios pares (salario % 2 == 0) e impares.
● Calcular el promedio de cada grupo.
Salida:
Promedio de salarios pares: 650.0
Promedio de salarios impares: 593.33
*/
function promediosalario(empleados){
    par = 0, conteopar = 0
    impar = 0, conteoimpar = 0
    for(i=0;i<empleados.length;i++){
        if(empleados[i].salario%2 === 0){
            par = par + empleados[i].salario
            conteopar++
        }else{
            impar=impar+empleados[i].salario
            conteoimpar++
        }
    }
    pro1 = par/conteopar
    pro2 = impar/conteoimpar
    console.log("Promedio de mayores:"+pro1.toFixed(2))
    console.log("Promedio de menores:"+pro2.toFixed(2))
}
// promediosalario([
// {nombre: "Ana", salario: 450},
// {nombre: "Luis", salario: 500},
// {nombre: "Carla", salario: 625},
// {nombre: "José", salario: 800},
// {nombre: "Marta", salario: 705}
// ])
