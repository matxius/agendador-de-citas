function horaOcupada(lista, hora) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i].hora === hora) return true;
    }
    return false;
}

function agendarCita(lista, cliente, servicio, hora) {
    if (horaOcupada(lista, hora)) return false;
    lista.push({ cliente: cliente, servicio: servicio, hora: hora, atendida: false });
    return true;
}

function atenderCita(lista, indice) {
    if (indice < 0 || indice >= lista.length) return false;
    lista[indice].atendida = true;
    return true;
}

function cancelarCita(lista, indice) {
    if (indice < 0 || indice >= lista.length) return false;
    lista.splice(indice, 1);
    return true;
}

module.exports = { agendarCita, atenderCita, cancelarCita };
