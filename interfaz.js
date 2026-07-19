function mostrarMenu() {
    console.log("\n--- AGENDA DE CITAS ---");
    console.log("1. Agendar cita");
    console.log("2. Ver agenda");
    console.log("3. Atender cita");
    console.log("4. Cancelar cita");
    console.log("5. Salir");
}

function mostrarCitas(lista) {
    if (lista.length === 0) {
        console.log("No hay citas agendadas.");
        return;
    }
    for (let i = 0; i < lista.length; i++) {
        const c = lista[i];
        let estado;
        if (c.atendida === true) {
            estado = "atendida";
        } else {
            estado = "pendiente";
        }
        console.log((i + 1) + ". " + c.cliente + " - " + c.servicio + " (" + c.hora + ") [" + estado + "]");
    }
}

module.exports = { mostrarMenu, mostrarCitas };
