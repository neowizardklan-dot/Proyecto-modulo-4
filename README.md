# 📘 Proyecto Modulo 4: Aplicación de Consola en JavaScript

Este proyecto es la entrega del módulo 4 curso front end since 2026 **Fundamentos de Programación en JavaScript**. Consiste en una aplicación interactiva que se ejecuta en el navegador, integrando operaciones lógicas, matemáticas y manipulación de estructuras de datos.

## Cómo ejecutar el proyecto

Para probar la aplicación, sigue estos pasos sencillos:

1. **Descarga** la carpeta del proyecto.
2. Ubica el archivo `index.html` y haz doble clic para abrirlo en tu navegador favorito (Chrome, Firefox, Edge).
3. Una vez abierto, haz clic en el botón **"Ejecutar Programa"**.
4. **Importante:** Para ver los reportes detallados, abre la consola del navegador:
   - Presiona `F12` o `Ctrl + Shift + I`.
   - Ve a la pestaña **Console (Consola)**.

     con estos pasos se puede revisar los resultados y el funcionamiento. IMPORTANTE

## Funcionalidades y Estructura del Código

IMPORTANTE > Seguir los pasos e instruciones.

El archivo principal `script.js` contiene toda la lógica, dividida en 3 módulos principales para cumplir con los requerimientos técnicos:

### 1. Operaciones Matemáticas (Calculadora)

- **Función:** `realizarOperacion(operacion, num1, num2)`
- **Descripción:** Permite al usuario elegir entre sumar, restar, multiplicar o dividir.
- **Detalles técnicos:**
  - Uso de estructura de control `switch` para manejar los casos.
  - Validación de datos numéricos con `isNaN`.
  - Prevención de errores críticos (división por cero).

### 2. Filtrado de Datos (Arrays y Ciclos)

- **Función:** `filtrarNumerosMayores(arreglo, limite)`
- **Descripción:** Dada una lista predefinida de números, el usuario ingresa un valor límite y el sistema devuelve solo aquellos números que son mayores a ese límite.
- **Detalles técnicos:**
  - Uso del método avanzado `.filter()` de JavaScript para recorrer el arreglo de forma eficiente.
  - Manejo de casos vacíos (si ningún número cumple la condición).

### 3. Gestión de Usuarios (Objetos y Clases)

- **Clase:** `Usuario`
- **Descripción:** Permite registrar nuevos usuarios en una base de datos simulada (arreglo de objetos).
- **Detalles técnicos:**
  - Implementación de una `class` con constructor para definir propiedades (`nombre`, `edad`, `ciudad`).
  - Inclusión de un método `presentarse()` dentro del objeto para devolver información formateada.
  - Uso de `confirm()` y `push()` para la interacción y almacenamiento.

## Requerimientos Cumplidos

- ✅ **Realiza Operaciones matematicas Basicas.**
- ✅ **implementa estructuras condicionales y bucles.**
- ✅ **Ejecución en consola del navegador.**
- ✅ **Ingreso de datos** mediante `prompt`.
- ✅ **Uso de funciones** para modularizar el código.
- ✅ **Estructuras de control** (`if`, `switch`).
- ✅ **Manejo de Arreglos y Objetos.**
- ✅ **Validaciones** de entrada de usuario.

## Tecnologías Utilizadas

- **HTML5:** Para la interfaz de ejecución.
- **JavaScript (ES6):** Lógica de programación.
- **VisualStudioCode:** Para la interfaz del codigo.

## Repositorio Github

## https://github.com/neowizardklan-dot/Proyecto-modulo-4

\_Proyecto realizado por Guillermo San Martin. Modulo 4 , Front end, Since2026
