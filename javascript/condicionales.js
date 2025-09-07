// Bloque A - Ejercicios con Condicionales
// Ejercicio 1: Crear una función que determine si un número es positivo, negativo o neutro.
//debugger
function positivoNegativo(numero){
    // typeof verifica si es número y isNaN verifica si no es NaN (Vacío o no es número)
    if (typeof numero !== 'number' || isNaN(numero)) {
        console.log("Error: Por favor ingrese un número válido.");
        return; // Salir de la función si no es un número válido
    }

    if(numero > 0){
        console.log(`El número ${numero} es positivo`);
    } else if (numero == 0){
         console.log(`El número ${numero} es neutro`);
    }else {
        console.log(`El número ${numero} es negativo`);
    }
}
// Para probar los ciclos debes comentar las llamadas desde aquí

//let number = parseInt(prompt("Ingrese un número: "));
//positivoNegativo(number);
//positivoNegativo(9);
//positivoNegativo(0);
//positivoNegativo(-70);


// Ejercicio 2: Costo de lapices
//debugger
function costoLapices(cantidad){
    let costoTotal = 0;

    if(cantidad >= 1000){
        costoTotal = cantidad * 0.85; // Aplicar 10% de descuento
    } else{
        costoTotal = cantidad * 0.90; // Sin descuento
    }
    console.log(`El costo total por ${cantidad} lapices es: $${costoTotal.toFixed(2)}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí

//let cantidadLapices = parseInt(prompt("Ingrese la cantidad de lapices a comprar: "));
//costoLapices(cantidadLapices);


// Ejercicio 3: Descuenrto en trajes
//debugger
function descuentoTraje(precio){
    let descuento = 0;

    if(precio > 2500){
        descuento = precio * 0.15; // Aplicar 15% de descuento
    } else if (precio > 1000 && precio <= 2500){ // Entre 1000 y 2500
        descuento = precio * 0.08; // Aplicar 8% de descuento
    } else{
        descuento = 0; // Sin descuento
    }
    let precioFinal = precio - descuento; // Calcular precio final

    console.log(`El precio final del traje es: $${precioFinal.toFixed(2)}`); // Mostrar precio final con dos decimales
}
// Para probar los ciclos debes comentar las llamadas de aquí

//let precioTraje = parseFloat(prompt("Ingrese el precio del traje: ")); // Usar parseFloat para permitir decimales
//descuentoTraje(precioTraje); // Llamar a la función con el precio ingresado 


// Ejercicio 4: Costo de viaje por autobuses
//debugger
function autobusTarifa(tipo, distancia, personas){
    let tarifa = 0;
    let personaCalculo = 0;
    let ct = 0;
    let cp = 0;

    /* if (typeof tipo !== 'string' || !["A", "B", "C"].includes(tipo.toUpperCase())) {
        console.log("Error: Por favor ingrese un tipo de autobús válido (A, B o C).");
        return; // Salir de la función si el tipo es inválido
    } */

    switch(tipo.toUpperCase()){ // Convertir a mayúsculas para evitar errores
        case "A":
            tarifa=2;
            break;
        case "B":
            tarifa=2.5;
            break;
        case "C":
            tarifa=3;
            break;
    }

    if (personas < 20){
        personaCalculo=20;
    }else{
        personaCalculo=personas;
    }
    ct = tarifa * distancia * personaCalculo;
    cp = ct / personas;

    console.log(`=== VIAJE EN AUTOBÚS - TIPO ${tipo.toUpperCase()} ===`);
    console.log(`La tarifa total es: ${ct}`);
    console.log(`La tarifa por persona es: ${cp.toFixed(2)}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
//let tip = prompt("Ingrese el tipo de autobús (A, B, C): ");
//let dist = parseInt(prompt("Ingrese la distancia a recorrer (en km): "));
//let pers = parseInt(prompt("Ingrese el número de personas que viajan: "));
//autobusTarifa(tip,dist,pers); 


// Ejercicio 5: Consultorio médico – costo de citas
//debugger
function costoCita(citas){
    let costo=0;
    let cc=0; 
    let ac=0;

    if (citas <= 3){
        cc = 200;
        costo = cc * citas;
        ac = costo;
    }else if (citas > 3 && citas <= 5){
        cc = 150;
        costo = cc * citas;
        ac = 600 + 150 * (citas - 3);
    }else if (citas > 5 && citas <= 8){
        cc = 100;
        costo = cc * citas;
        ac= 600 + 300 + 100 * (citas - 5);
    }else{
        cc = 50;
        costo = cc * citas;
        ac = 600 + 300 + 300 + 50 * (citas - 8) + 50;
    }
    console.log(`El costo total por ${citas} citas es: $${costo.toFixed(2)}`);
    console.log(`El acumulado por cita es: $${ac}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
//let cantidadCitas = parseInt(prompt("Ingrese la cantidad de citas a reservar: "));
//costoCita(cantidadCitas); 


// Ejercicio 6: Fábrica El Cometa – precio de venta 
//debugger
function calcularPrecioVenta(materiaPrima, clave) {
    let manoObra = 0;
    let gastosFabricacion = 0;
    let margenGanancia = 0;

    if (clave == 1) {
        manoObra = materiaPrima * 0.50; // 50% de MP
        gastosFabricacion = materiaPrima * 0.25; // 25% de MP
        margenGanancia = 0.30; // 30% sobre costo de producción
    } else if (clave == 2) {
        manoObra = materiaPrima * 0.60; // 60% de MP
        gastosFabricacion = materiaPrima * 0.30; // 30% de MP
        margenGanancia = 0.35; // 35% sobre costo de producción
    } else if (clave == 3) {
        manoObra = materiaPrima * 0.75; // 75% de MP
        gastosFabricacion = materiaPrima * 0.35; // 35% de MP
        margenGanancia = 0.45; // 45% sobre costo de producción
    } else if (clave == 4) {
        manoObra = materiaPrima * 0.80; // 80% de MP
        gastosFabricacion = materiaPrima * 0.40; // 40% de MP
        margenGanancia = 0.50; // 50% sobre costo de producción
    } else if (clave == 5) {
        manoObra = materiaPrima * 0.90; // 90% de MP
        gastosFabricacion = materiaPrima * 0.45; // 45% de MP
        margenGanancia = 0.55; // 55% sobre costo de producción
    } else if (clave == 6) {
        manoObra = materiaPrima * 1.00; // 100% de MP
        gastosFabricacion = materiaPrima * 0.50; // 50% de MP
        margenGanancia = 0.60; // 60% sobre costo de producción
    } else {
        console.log("Clave inválida. Use valores del 1 al 6.");
        return;
    }
    let costoProduccion = materiaPrima + manoObra + gastosFabricacion;
    let ganancia = costoProduccion * margenGanancia;
    let precioVenta = costoProduccion + ganancia;

    console.log(`=== FÁBRICA EL COMETA - CLAVE ${clave} ===`);
    console.log(`Materia Prima: $${materiaPrima.toFixed(2)}`);
    console.log(`Mano de Obra: $${manoObra.toFixed(2)}`);
    console.log(`Gastos de Fabricación: $${gastosFabricacion.toFixed(2)}`);
    console.log(`Costo de Producción: $${costoProduccion.toFixed(2)}`);
    console.log(`Precio de Venta: $${precioVenta.toFixed(2)}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
//let materiaPrima = parseFloat(prompt("Ingrese el costo de la materia prima: $")); // Solicitar datos al usuario
//let clave = parseInt(prompt("Ingrese la clave (1-6): "));
//calcularPrecioVenta(materiaPrima, clave); // Llamar a la función con los datos ingresados


// Ejercicio 7: Banco XYZ – aumento de crédito
function aumentoCredito(creditoActual, tipoTarjeta) {
    let porcentajeAumento = 0;
    
    if (tipoTarjeta == 1) {
        porcentajeAumento = 0.25; // 25% de aumento
    } else if (tipoTarjeta == 2) {
        porcentajeAumento = 0.35; // 35% de aumento
    } else if (tipoTarjeta == 3) {
        porcentajeAumento = 0.40; // 40% de aumento
    } else {
        porcentajeAumento = 0.50; // 50% de aumento para cualquier otro tipo
    }
    let aumento = creditoActual * porcentajeAumento;
    let nuevoCredito = creditoActual + aumento;
    
    console.log(`=== BANCO XYZ - AUMENTO DE CRÉDITO ===`);
    console.log(`Crédito actual: $${creditoActual.toFixed(2)}`);
    console.log(`Tipo de tarjeta: ${tipoTarjeta}`);
    console.log(`Porcentaje de aumento: ${(porcentajeAumento * 100)}%`);
    console.log(`Aumento: $${aumento.toFixed(2)}`);
    console.log(`Nuevo crédito: $${nuevoCredito.toFixed(2)}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
// Solicitar datos al usuario
//let creditoActual = parseFloat(prompt("Ingrese el crédito actual: $"));
//let tipoTarjeta = parseInt(prompt("Ingrese el tipo de tarjeta (1, 2, 3 u otro): "));
//aumentoCredito(creditoActual, tipoTarjeta);


// Ejercicio 8: Paquetería – costo de envío
function costoEnvio(peso, zona) {
    let costoPorKg = 0;
    
    // Verificar restricción de peso
    if (peso > 5) { // Peso máximo es 5 kg
        console.log("Error: El peso máximo permitido es 5 kg."); // Messaje de error
        return; // Salir de la función si el peso excede el límite
    }
    
    // Determinar costo por kg según la zona
    if (zona.toLowerCase() === "america" || zona.toLowerCase() === "américa") { // Aceptar ambas variantes
        costoPorKg = 45; // $45 por kg
    } else if (zona.toLowerCase() === "europa") { // Aceptar minúsculas
        costoPorKg = 60; // $60 por kg
    } else if (zona.toLowerCase() === "asia") { // Aceptar minúsculas
        costoPorKg = 75; // $75 por kg
    } else if (zona.toLowerCase() === "africa" || zona.toLowerCase() === "áfrica") { // Aceptar ambas variantes
        costoPorKg = 80; // $80 por kg
    } else if (zona.toLowerCase() === "oceania" || zona.toLowerCase() === "oceanía") { // Aceptar ambas variantes
        costoPorKg = 85; // $85 por kg
    } else { // Zona inválida
        console.log("Error: Zona no válida. Use: América, Europa, Asia, África u Oceanía."); // Messaje de error
        return; // Salir de la función si la zona es inválida
    }
    let costoTotal = peso * costoPorKg; // Calcular costo total de envío
    
    // Mostrar detalles del envío
    console.log(`=== PAQUETERÍA INTERNACIONAL ===`);
    console.log(`Peso del paquete: ${peso} kg`);
    console.log(`Zona de destino: ${zona}`);
    console.log(`Costo por kg: $${costoPorKg.toFixed(2)}`);
    console.log(`Costo de envío: $${costoTotal.toFixed(2)}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
// Solicitar datos al usuario
//let peso = parseFloat(prompt("Ingrese el peso del paquete (máximo 5 kg): "));
//let zona = prompt("Ingrese la zona de destino (América, Europa, Asia, África, Oceanía): ");
//costoEnvio(peso, zona); // Llamar a la función con los datos ingresados */


// Ejercicio 9: Clasificación de edades
function clasificarEdad(edad) { // Función para clasificar edad
    let clasificacion = ""; // Variable para almacenar la clasificación
    
    if (edad >= 1 && edad <= 3) { // Rango de edad para infantes
        clasificacion = "Infante";
    } else if (edad >= 4 && edad <= 13) { // Rango de edad para niños
        clasificacion = "Niño";
    } else if (edad >= 14 && edad <= 17) { // Rango de edad para adolescentes
        clasificacion = "Adolescente"; 
    } else if (edad >= 18 && edad <= 35) { // Rango de edad para jóvenes
        clasificacion = "Joven";
    } else if (edad >= 36 && edad <= 64) { // Rango de edad para adultos
        clasificacion = "Adulto";
    } else if (edad >= 65) { // Rango de edad para adultos mayores
        clasificacion = "Adulto mayor";
    } else { // Edad inválida
        console.log("Error: Edad inválida. Ingrese una edad válida (1 año o más)."); // Messaje de error
        return; // Salir de la función si la edad es inválida
    }
    console.log(`=== CLASIFICACIÓN DE EDADES ===`);
    console.log(`Edad ingresada: ${edad} años`);
    console.log(`Clasificación: ${clasificacion}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
// Solicitar datos al usuario
//let edad = parseInt(prompt("Ingrese la edad: "));
//clasificarEdad(edad); // Llamar a la función con la edad ingresada */


// Ejercicio 10- Número equivalente a días de la semana
function diaSemana(numero) { // Función para determinar el día de la semana
    let dia = ""; // Variable para almacenar el día correspondiente
    
    switch (numero) { // Estructura switch para determinar el día
        case 1:
            dia = "Lunes";
            break;
        case 2:
            dia = "Martes";
            break;
        case 3:
            dia = "Miércoles";
            break;  
        case 4:
            dia = "Jueves";
            break; 
        case 5:
            dia = "Viernes";
            break;
        case 6:
            dia = "Sábado";
            break;
        case 7:
            dia = "Domingo";
            break;
        default: // Caso para número inválido
            console.log("Error: Número inválido. Ingrese un número del 1 al 7.");
            return; // Salir de la función si el número es inválido
    }
    console.log(`=== DÍA DE LA SEMANA ===`);
    console.log(`Número ingresado: ${numero}`);
    console.log(`Día correspondiente: ${dia}`);
}
// Para probar los ciclos debes comentar las llamadas de aquí
// Solicitar datos al usuario
//let numeroDia = parseInt(prompt("Ingrese un número del 1 al 7: "));
// Llamar a la función
//diaSemana(numeroDia); // Llamar a la función con el número ingresado