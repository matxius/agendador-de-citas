const prompt = require("prompt-sync")();
const citas = require("./citas.js");
const interfaz = require("./interfaz.js");

const lista = [];

while (true) {
  interfaz.mostrarMenu();
  const opcion = prompt("Elige una opción: ");

  if (opcion.toLowerCase() === "salir") {
    console.log("Hasta luego.");
    break;
  }

  switch (opcion) {
    case "1": {
      const cliente = prompt("Nombre del cliente: ");
      if (cliente.trim() === "") {
        console.log("El nombre del cliente no puede estar vacío.");
        break;
      }
      const servicio = prompt("Servicio: ");
      const hora = prompt("Hora: ");
      const agendada = citas.agendarCita(lista, cliente, servicio, hora);
      if (agendada === true) {
        console.log("Cita agendada.");
      } else {
        console.log("Ya existe una cita a esa hora.");
      }
      break;
    }
    case "2":
      interfaz.mostrarCitas(lista);
      break;
    case "3": {
      const num = Number(prompt("Número de cita a atender: "));
      const atendida = citas.atenderCita(lista, num - 1);
      if (atendida === true) {
        console.log("Cita atendida.");
      } else {
        console.log("Esa cita no existe.");
      }
      break;
    }
    case "4": {
      const num = Number(prompt("Número de cita a cancelar: "));
      const cancelada = citas.cancelarCita(lista, num - 1);
      if (cancelada === true) {
        console.log("Cita cancelada.");
      } else {
        console.log("Esa cita no existe.");
      }
      break;
    }
    case "5":
      console.log("Hasta luego.");
      break;
    default:
      console.log("Opción no válida.");
  }

  if (opcion === "5") break;
}
