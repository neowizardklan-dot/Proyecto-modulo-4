/*
  =========================================================================
  PROYECTO MODULO 4: APLICACIÓN DE CONSOLA EN JAVASCRIPT
  Módulo: Fundamentos de programación FRONT END SINCE2026
  Autor: Guillermo San Martin L.
  Descripción: Este programa integra operaciones matemáticas, filtrado de
  arreglos y creación de objetos interactuando con el usuario.
  =========================================================================
*/

// ==========================================
// 1. VARIABLES Y ARREGLOS GLOBALES
// ==========================================

// Definimos un arreglo (lista) de números para usar más tarde en la función de filtrado.
// Estos son los datos que vamos a analizar.
const listaNumeros = [15, 2, 35, 10, 8, 45, 60, 3];

// Definimos un arreglo vacío para guardar los usuarios que creemos.
// Esto simula una pequeña "base de datos" en memoria.
const baseDatosUsuarios = [];

// ==========================================
// 2. FUNCIONES DEL SISTEMA O APP
// ==========================================

/**
 * FUNCIÓN: realizarOperacion
 * ---------------------------
 * Objetivo: Realizar cálculos matemáticos básicos.
 * Parámetros:
 *  - operacion: Texto que indica qué hacer ("sumar", "restar", "dividir", "Multiplicar".)
 *  - num1: Primer número ingresado por el usuario.
 *  - num2: Segundo número ingresado por el usuario.
 */
function realizarOperacion(operacion, num1, num2) {
  // Validación 1: Verificamos si lo que ingresó el usuario son realmente números.
  // isNaN significa "Is Not a Number" (No es un número).
  if (isNaN(num1) || isNaN(num2)) {
    return 'Error: Uno de los valores ingresados no es un número válido.';
  }

  let resultado; // Variable para guardar el resultado final.

  // Estructura de control SWITCH: Evaluamos la variable 'operacion'.
  // Convertimos a minúsculas (.toLowerCase) para evitar errores si escriben "SUMAR". por si alguien lo escribe mayuscula
  switch (operacion.toLowerCase()) {
    case 'sumar':
      resultado = num1 + num2;
      break;
    case 'restar':
      resultado = num1 - num2;
      break;
    case 'multiplicar':
      resultado = num1 * num2;
      break;
    case 'dividir':
      // Validación 2: No se puede dividir por cero.
      if (num2 === 0) {
        return 'Error: No es posible dividir por cero.';
      }
      resultado = num1 / num2;
      break;
    default:
      return "Error: Operación no valida. Intenta 'sumar', 'restar', etc.";
  }

  // Retornamos el resultado formateado en un texto legible.
  return `El resultado de ${operacion} es: ${resultado}`;
}

/**
 * FUNCIÓN: filtrarNumerosMayores
 * -------------------------------
 * Objetivo: Recorrer un arreglo y devolver solo los números que sean
 * mayores a un límite especificado por el usuario. "se le indica que parametros"
 */
function filtrarNumerosMayores(arreglo, limite) {
  // Usamos el método .filter(). Este método crea un NUEVO arreglo
  // con todos los elementos que cumplan la condición (num > limite).
  let filtrados = arreglo.filter(function (numero) {
    return numero > limite;
  });

  // Si el arreglo resultante está vacío, significa que ninguno cumplió la condición.
  if (filtrados.length === 0) {
    return 'Ningún número es mayor al límite ingresado.';
  }

  return filtrados;
}

/**
 * CLASE/OBJETO: Usuario
 * ----------------------
 * Objetivo: Crear una estructura para guardar datos de personas.
 * Usamos una "Clase" que actúa como plantilla para crear objetos.
 */
class Usuario {
  constructor(nombre, edad, ciudad) {
    this.nombre = nombre; // Asignamos el nombre
    this.edad = edad; // Asignamos la edad
    this.ciudad = ciudad; // Asignamos la ciudad
  }

  // Método: Una función dentro del objeto que devuelve una presentación.
  presentarse() {
    return `Hola, soy ${this.nombre}, tengo ${this.edad} años y vivo en ${this.ciudad}.`;
  }
}

// ==========================================
// 3. EJECUCIÓN PRINCIPAL (INTERACCIÓN)
// ==========================================

// Esta función agrupa toda la lógica para que el programa corra ordenado.
function iniciarAplicacion() {
  // --- PASO 1: OPERACIONES MATEMÁTICAS ---
  alert('PASO 1: Calculadora Básica');

  // Pedimos la operación al usuario mediante prompt
  let operacionInput = prompt(
    '¿Qué operación deseas realizar? (sumar, restar, multiplicar, dividir)'
  );

  // Pedimos los números y los convertimos a decimales con parseFloat
  let numero1 = parseFloat(prompt('Ingresa el primer número:'));
  let numero2 = parseFloat(prompt('Ingresa el segundo número:'));

  // Llamamos a la función y mostramos el resultado
  let resultadoCalculo = realizarOperacion(operacionInput, numero1, numero2);
  console.log('--- Resultado de la Operación ---');
  console.log(resultadoCalculo);
  alert(resultadoCalculo); // Mostramos también en ventana emergente

  // --- PASO 2: FILTRADO DE ARREGLOS ---
  alert('PASO 2: Filtrado de Números');

  // Mostramos la lista actual para que el usuario sepa qué hay
  console.log('Lista actual de números:', listaNumeros);

  // Pedimos un número límite para filtrar
  let limiteUsuario = parseFloat(
    prompt(`La lista es: [${listaNumeros}]. \nIngresa un número para ver cuáles son mayores a ese:`)
  );

  // Ejecutamos la función de filtrado
  let resultadoFiltro = filtrarNumerosMayores(listaNumeros, limiteUsuario);
  console.log(`--- Números mayores a ${limiteUsuario} ---`);
  console.log(resultadoFiltro);

  // --- PASO 3: GESTIÓN DE USUARIOS (OBJETOS) ---
  alert('PASO 3: Registro de Usuario');

  // Preguntamos si quiere registrarse usando confirm (Devuelve true o false)
  let deseaRegistrar = confirm('¿Deseas registrar un nuevo usuario en el sistema?');

  if (deseaRegistrar) {
    // Pedimos los datos del usuario
    let nombreUser = prompt('Ingresa tu nombre:');
    let edadUser = parseInt(prompt('Ingresa tu edad:'));
    let ciudadUser = prompt('Ingresa tu ciudad:');

    // Creamos una nueva instancia (objeto) de la clase Usuario
    let nuevoUsuario = new Usuario(nombreUser, edadUser, ciudadUser);

    // Guardamos el objeto en nuestro arreglo "base de datos"
    baseDatosUsuarios.push(nuevoUsuario);

    // Mostramos el resultado usando el método del objeto
    console.log('--- Nuevo Usuario Registrado ---');
    console.log(nuevoUsuario.presentarse());

    // Mostramos la tabla completa de usuarios (útil para debug)
    console.table(baseDatosUsuarios);

    alert('¡Usuario registrado con éxito! Revisa la consola (F12) para ver los detalles.');
  } else {
    alert('Has decidido no registrarte. ¡Hasta luego!');
  }
}

// iniciarAplicacion();
