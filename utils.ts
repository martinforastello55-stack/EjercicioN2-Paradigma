// utils.ts
// Funciones auxiliares: lectura de datos y menús

import readlineSync from "readline-sync";

export function leerTexto(mensaje: string): string {
  return readlineSync.question(mensaje);
}

export function leerNumero(mensaje: string): number {
  const valor = readlineSync.questionInt(mensaje);
  return valor;
}

export function mostrarMenu(): void {
  console.log("\n===== MENÚ DE TAREAS =====");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas");
  console.log("3. Completar tarea");
  console.log("4. Eliminar tarea");
  console.log("0. Salir");
}
