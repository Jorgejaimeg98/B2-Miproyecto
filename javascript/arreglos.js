// Bloque C: Ejercicios con Arreglos
// Ejercicio 1: Clasificación de números en un arreglo
function clasificarNumerosArreglos(n){

    for (let c = 0; c < n.length; c++){
        positivoNegativo(n[c]);
    }
}
//let numeros = [10, -5, 0, 23, -1, 7];
//clasificarNumerosArreglos(numeros);


// Ejercicio 2: Costo total de compras de lápices en un arreglo
function costoTotalLapicesArreglos(cant){     
    for (let c = 0; c < cant.length; c++){
        costoLapices(cant[c]);
    }
}
//let cantLapices = [1200, 800, 500];
//costoTotalLapicesArreglos(cantLapices);


// Ejercicio 3: Costo total de compras de trajes en un arreglo
function costoTotalTrajesArreglos(cant){     
    for (let c = 0; c < cant.length; c++){
        descuentoTraje(cant[c]);
    }
}               
//let cantTrajes = [3300, 3000, 2000];
//costoTotalTrajesArreglos(cantTrajes);


// Ejercicio 4: Tarifas de viajes en autobús en un arreglo
function autobusTarifaArreglos(viajes){   
    //                   0           1           2
    //                0  1   2     0  1  2   0  1   2
    let ele = []
    console.log(ele, ele[0],ele[1],ele[2]);
    for (let c=0;c < viajes.length; c++){
        ele = viajes[c]
        tip = ele[0];
        dist = ele[1];
        pers = ele[2];
        autobusTarifa(tip,dist,pers);
    }
}
let viajes = [
    ["A", 100, 15],
    ["B", 40, 35],
    ["C", 50, 30]
];
//autobusTarifaArreglos(viajes);

// Ejercicio 5: Consultorio médico – costo de citas arreglos
function costoCitaArreglos(citas){
    for (let c=0;c < citas.length; c++){
        costoCita(citas[c]);
    }
}
//costoCitaArreglos([1, 5, 9]);


// Ejercicio 6: Fábrica El Cometa – precio de venta arreglos
function precioVentaArreglos(materias, claves){
    for (let c=0;c < materias.length; c++){
        calcularPrecioVenta(materias[c], claves[c]);
    }
}
//precioVentaArreglos([1000, 2000], [3, 1]); // arreglos de materias primas y claves


// Ejercicio 7: Banco XYZ – aumento de crédito arreglos
function aumentoCreditoArreglos(creditos, tipo){
    for (let c=0;c < creditos.length; c++){
        aumentoCredito(creditos[c], tipo[c]);
    }
}
//aumentoCreditoArreglos([1000, 15000], [2, 3]); // arreglos de créditos y tipos


// Ejercicio 8: Paquetería – costo de envío arreglos
function costoEnvioArreglos(pesos, zonas){
    for (let c=0;c < pesos.length; c++){
        costoEnvio(pesos[c], zonas[c]);
    }
}
//costoEnvioArreglos([4, 6], ["europa", "Asia"]); // arreglos de pesos y zonas


// Ejercicio 9: Clasificación de edades arreglos
function clasificacionEdadesArreglos(edades){
    for (let c=0;c < edades.length; c++){
        clasificarEdad(edades[c]);
    }   
}
//clasificacionEdadesArreglos([3, 15, 70]); // arreglo de edades


// Ejercicio 10: Número equivalente a días de la semana arreglos
function diasSemanaArreglos(numeros){
    for (let c=0;c < numeros.length; c++){  
        diaSemana(numeros[c]);
    } 
}
//diasSemanaArreglos([1, 3, 7, 9]); // arreglo de números