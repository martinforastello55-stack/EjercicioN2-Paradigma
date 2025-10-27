// main.ts
// Programa principal estructurado y modular
import { agregarTarea, listarTareas, completarTarea, eliminarTarea, } from "./tarea.js";
import { leerTexto, leerNumero, mostrarMenu } from "./utils.js";
let opcion;
do {
    mostrarMenu();
    opcion = leerNumero("Selecciona una opción: ");
    switch (opcion) {
        case 1:
            const desc = leerTexto("Ingrese la descripción de la tarea: ");
            agregarTarea(desc);
            break;
        case 2:
            listarTareas();
            break;
        case 3:
            const idCompletar = leerNumero("Ingrese el ID de la tarea a completar: ");
            completarTarea(idCompletar);
            break;
        case 4:
            const idEliminar = leerNumero("Ingrese el ID de la tarea a eliminar: ");
            eliminarTarea(idEliminar);
            break;
        case 0:
            console.log("👋 Saliendo del programa...");
            break;
        default:
            console.log("❗ Opción no válida. Intente nuevamente.");
    }
} while (opcion !== 0);
