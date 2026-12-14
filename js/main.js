// Organizador de torneo de padel

const MAXIMO_PAREJAS = 6;

const parejasInscriptas = [
  "Yahela y Gina",
  "Elena y Silvia",
  "Laura y Iratxe",
  "Edurne y Lissy",
  "Bea y Irati"
];

const listaDeEspera = [];

function pedirPareja() {
  const jugadorDerecha = prompt("Escribí el nombre del jugador de derecha:");
  const jugadorReves = prompt("Escribí el nombre del jugador de revés:");

  if (jugadorDerecha === null || jugadorDerecha === "" || jugadorReves === null || jugadorReves === "") {
    alert("Tenés que escribir el nombre de los dos jugadores.");
    return "";
  }

  return jugadorDerecha + " y " + jugadorReves;
}

function verParejas() {
  let texto = "PAREJAS INSCRIPTAS\n";
  let numero = 1;

  for (const pareja of parejasInscriptas) {
    texto = texto + "Pareja " + numero + ": " + pareja + "\n";
    numero++;
  }

  texto = texto + "\nLISTA DE ESPERA\n";

  if (listaDeEspera.length === 0) {
    texto = texto + "No hay parejas en espera.";
  }

  numero = 1;
  for (const pareja of listaDeEspera) {
    texto = texto + "Pareja " + numero + ": " + pareja + "\n";
    numero++;
  }

  console.log(texto);
  alert(texto);
}

function inscribirPareja() {
  const pareja = pedirPareja();

  if (pareja === "") {
    return;
  }

  // si ya hay 6 parejas va a la lista de espera
  if (parejasInscriptas.length < MAXIMO_PAREJAS) {
    parejasInscriptas.push(pareja);
    console.log("La pareja " + pareja + " quedó inscripta en el torneo.");
    alert("La pareja " + pareja + " quedó inscripta en el torneo.");
  } else {
    listaDeEspera.push(pareja);
    console.log("El torneo está completo. La pareja " + pareja + " pasa a la lista de espera.");
    alert("El torneo está completo. La pareja " + pareja + " pasa a la lista de espera.");
  }
}

function inscribirCabezaDeSerie() {
  const pareja = pedirPareja();

  if (pareja === "") {
    return;
  }

  parejasInscriptas.unshift(pareja);
  let mensaje = "La pareja cabeza de serie " + pareja + " se agregó al principio.";

  if (parejasInscriptas.length > MAXIMO_PAREJAS) {
    const desplazada = parejasInscriptas.pop();
    listaDeEspera.unshift(desplazada);
    mensaje = mensaje + "\nLa pareja " + desplazada + " pasa a la lista de espera.";
  }

  console.log(mensaje);
  alert(mensaje);
}

function eliminarUltimaPareja() {
  if (parejasInscriptas.length === 0) {
    alert("No hay parejas inscriptas.");
    return;
  }

  const eliminada = parejasInscriptas.pop();
  console.log("Se ha eliminado la pareja: " + eliminada);
  alert("Se ha eliminado la pareja: " + eliminada);

  cubrirPlaza();
}

function eliminarPrimeraPareja() {
  if (parejasInscriptas.length === 0) {
    alert("No hay parejas inscriptas.");
    return;
  }

  const eliminada = parejasInscriptas.shift();
  console.log("Se ha eliminado la pareja: " + eliminada);
  alert("Se ha eliminado la pareja: " + eliminada);

  cubrirPlaza();
}

// cuando se libera un lugar entra la primera de la lista de espera
function cubrirPlaza() {
  if (listaDeEspera.length > 0) {
    const siguiente = listaDeEspera.shift();
    parejasInscriptas.push(siguiente);
    console.log("La pareja " + siguiente + " sale de la lista de espera y entra al torneo.");
    alert("La pareja " + siguiente + " sale de la lista de espera y entra al torneo.");
  }
}

function buscarPareja() {
  const buscada = prompt("Escribí la pareja que querés buscar (por ejemplo: Yahela y Gina):");

  if (parejasInscriptas.includes(buscada)) {
    const posicion = parejasInscriptas.indexOf(buscada);
    console.log("La pareja " + buscada + " está inscripta, es la pareja número " + (posicion + 1));
    alert("La pareja " + buscada + " está inscripta, es la pareja número " + (posicion + 1));
  } else if (listaDeEspera.includes(buscada)) {
    const posicion = listaDeEspera.indexOf(buscada);
    console.log("La pareja " + buscada + " está en la lista de espera, es la número " + (posicion + 1));
    alert("La pareja " + buscada + " está en la lista de espera, es la número " + (posicion + 1));
  } else {
    console.log("La pareja " + buscada + " no está inscripta.");
    alert("La pareja " + buscada + " no está inscripta.");
  }
}

function modificarPareja() {
  verParejas();

  const numero = Number(prompt("Escribí el número de la pareja inscripta que querés modificar:"));

  if (numero >= 1 && numero <= parejasInscriptas.length) {
    const indice = numero - 1;
    const anterior = parejasInscriptas[indice];
    const nueva = pedirPareja();

    if (nueva === "") {
      return;
    }

    parejasInscriptas.splice(indice, 1, nueva);
    console.log("La pareja " + anterior + " fue reemplazada por " + nueva);
    alert("La pareja " + anterior + " fue reemplazada por " + nueva);
  } else {
    alert("Ese número de pareja no existe.");
  }
}

const menu =
  "PADEL TOURNAMENT ORGANIZER\n\n" +
  "Elegí una opción:\n\n" +
  "1. Ver parejas\n" +
  "2. Inscribir pareja\n" +
  "3. Inscribir pareja cabeza de serie\n" +
  "4. Eliminar la última pareja inscripta\n" +
  "5. Eliminar la primera pareja\n" +
  "6. Buscar pareja\n" +
  "7. Modificar pareja\n" +
  "0. Salir";

let opcion = prompt(menu);

while (opcion !== "0" && opcion !== null) {
  if (opcion === "1") {
    verParejas();
  } else if (opcion === "2") {
    inscribirPareja();
  } else if (opcion === "3") {
    inscribirCabezaDeSerie();
  } else if (opcion === "4") {
    eliminarUltimaPareja();
  } else if (opcion === "5") {
    eliminarPrimeraPareja();
  } else if (opcion === "6") {
    buscarPareja();
  } else if (opcion === "7") {
    modificarPareja();
  } else {
    alert("Esa opción no es válida. Probá de nuevo.");
  }

  opcion = prompt(menu);
}

console.log("Gracias por usar el organizador del torneo. Nos vemos en la cancha!");