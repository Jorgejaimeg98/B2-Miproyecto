
// Bloque B - Ejercicios con Ciclos
// Ejercicio 1:  N números positivos o negativos
function seriePositivoNegativo(n){
    let c=0, numero;

    alert("Ejercicio 1:  N números positivos o negativos con Ciclos ");
    while (c < n){
        numero = parseInt(prompt("Ingrese un número: "));
        positivoNegativo(numero);
        c++;
    }
}
//seriePositivoNegativo(5); // llamar a la función con el número de entradas que se desean realizar 


// Ejercicio 2: N compras de lápices
function serieComprasLapices(n){
    let c=1, cantidad;
    alert("Ejercicio 2: N compras de lápices con Ciclos "); 
    while (c < n){
        cantidad = parseInt(prompt("Ingrese la cantidad de lápices: "));
        costoLapices(cantidad);
        c++;
    }
}
//serieComprasLapices(2); 


// Ejercicio 3: N compras  de trajes
function serieDescuentoTrajes(n){
    let c=1, cantidad;
    alert("Ejercicio 3: N compras de trajes con Ciclos ");
    while (c < n){
        cantidad = parseInt(prompt("Ingrese la cantidad de trajes: "));
        descuentoTraje(cantidad);
        c++;
    }
}
//serieDescuentoTrajes(2);


// Ejercicio 4: N viajes en autobús
function serieAutobusTarifa(n){
    let c=1, tip, dist, pers;
    alert("Ejercicio 4: N viajes en autobús con Ciclos ");
    while (c <= n){
        tip = prompt("Ingrese el tipo de autobús (A, B, C): ");
        dist = parseInt(prompt("Ingrese la distancia a recorrer (en km): "));
        pers = parseInt(prompt("Ingrese el número de personas que viajan: "));
        autobusTarifa(tip, dist, pers);
        c++;
    }
}
//serieAutobusTarifa(2);


// Ejercicio 5:  N pacientes en consultorio
function serieCostoCita(n){
    let c=1, cantidad;
    alert("Ejercicio 5: N pacientes en consultorio con Ciclos ");
    while (c < n){
        cantidad = parseInt(prompt("Ingrese la cantidad de citas: "));
        costoCita(cantidad);
        c++;
    }
}
//serieCostoCita(2);


// Ejercicio 6: N artículos de la Fábrica El Cometa
function seriePrecioVenta(n){
    let c=1, materiaPrima, clave;
    alert("Ejercicio 6: N artículos de la Fábrica El Cometa con Ciclos ");
    while (c < n){
        materiaPrima = parseFloat(prompt("Ingrese el costo de la materia prima: $"));
        clave = parseInt(prompt("Ingrese la clave (1-6): "));
        calcularPrecioVenta(materiaPrima, clave);
        c++;
    }       
}
//seriePrecioVenta(2);

// Ejercicio 7: N clientes del Banco XYZ
function serieAumentoCredito(n){
    let c=1, creditoActual;
    alert("Ejercicio 7: N clientes del Banco XYZ con Ciclos ");
    while (c < n){
        creditoActual = parseFloat(prompt("Ingrese el crédito actual: $"));
        tipoTarjeta = parseInt(prompt("Ingrese el tipo de tarjeta (1, 2, 3 u otro): "));
        aumentoCredito(creditoActual, tipoTarjeta);
        c++;
    }   
}
//serieAumentoCredito(2);

// Ejercicio 8: N paquetes en la paquetería
function serieCostoEnvio(n){
    let c=1, peso;
    alert("Ejercicio 8: N paquetes en la paquetería con Ciclos ");
    while (c < n){
        peso = parseFloat(prompt("Ingrese el peso del paquete (en kg): "));
        zona = prompt("Ingrese la zona de destino (América, Europa, Asia, África, Oceanía): ");
        costoEnvio(peso, zona);
        c++;
    }
}
//serieCostoEnvio(2);

// Ejercicio 9: N personas para clasificación de edades
function serieClasificarEdad(n){
    let c=0, edad;
    alert("Ejercicio 9: N personas para clasificación de edades con Ciclos ");
    while (c < n){
        edad = parseInt(prompt("Ingrese la edad: "));
        clasificarEdad(edad);
        c++;
    }
}
//serieClasificarEdad(3); // llamar a la función con el número de personas que se desean clasificar


// Ejercicio 10: N números equivalentes a días de la semana
function serieDiaSemana(n){
    let c=0, numero;
    alert("Ejercicio 10: N números equivalentes a días de la semana con Ciclos ");
    while (c < n){
        numero = parseInt(prompt("Ingrese un número (1-7): "));
        diaSemana(numero);
        c++;
    }
}
//serieDiaSemana(3); // llamar a la función con el número de entradas que se desean realizar