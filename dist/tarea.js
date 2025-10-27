// tareas.ts
// Lógica principal para gestionar las tareas (programación estructurada)
let tareas = [];
let contadorId = 1;
// Agregar una tarea
export function agregarTarea(descripcion) {
    const nuevaTarea = {
        id: contadorId++,
        descripcion,
        completada: false,
    };
    tareas.push(nuevaTarea);
    console.log(`✅ Tarea agregada: "${descripcion}"`);
}
// Listar todas las tareas
export function listarTareas() {
    if (tareas.length === 0) {
        console.log("📭 No hay tareas registradas.");
        return;
    }
    console.log("\n📋 Lista de Tareas:");
    tareas.forEach((tarea) => {
        const estado = tarea.completada ? "✔️ Completada" : "❌ Pendiente";
        console.log(`ID: ${tarea.id} | ${tarea.descripcion} | Estado: ${estado}`);
    });
    console.log();
}
// Marcar tarea como completada
export function completarTarea(id) {
    const tarea = tareas.find((t) => t.id === id);
    if (tarea) {
        tarea.completada = true;
        console.log(`🎯 Tarea ${id} marcada como completada.`);
    }
    else {
        console.log("⚠️ No se encontró una tarea con ese ID.");
    }
}
// Eliminar tarea
export function eliminarTarea(id) {
    const index = tareas.findIndex((t) => t.id === id);
    if (index !== -1) {
        const eliminada = tareas.splice(index, 1)[0];
        console.log(`🗑️ Tarea eliminada: "${eliminada.descripcion}"`);
    }
    else {
        console.log("⚠️ No se encontró una tarea con ese ID.");
    }
}
