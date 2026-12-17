// Organizador de torneo de padel

const MAXIMO_PAREJAS = 6;
const PUNTOS_POR_VICTORIA = 3;

// Clase que representa a cada pareja del torneo
class Pareja {
  constructor(id, jugadorDerecha, jugadorReves, categoria) {
    this.id = id;
    this.jugadorDerecha = jugadorDerecha;
    this.jugadorReves = jugadorReves;
    this.categoria = categoria;
    this.partidosJugados = 0;
    this.puntos = 0;
  }

  obtenerNombre() {
    return this.jugadorDerecha + " y " + this.jugadorReves;
  }

  registrarVictoria() {
    this.partidosJugados++;
    this.puntos = this.puntos + PUNTOS_POR_VICTORIA;
  }

  registrarDerrota() {
    this.partidosJugados++;
  }

  obtenerResumen() {
    return this.obtenerNombre() +
      " | Categoría: " + this.categoria +
      " | Partidos: " + this.partidosJugados +
      " | Puntos: " + this.puntos;
  }
}

// Parejas inscriptas al inicio
const pareja1 = new Pareja(1, "Yahela", "Gina", "A");
const pareja2 = new Pareja(2, "Elena", "Silvia", "B");
const pareja3 = new Pareja(3, "Laura", "Iratxe", "A");
const pareja4 = new Pareja(4, "Edurne", "Lissy", "B");
const pareja5 = new Pareja(5, "Bea", "Irati", "A");

const parejasInscriptas = [pareja1, pareja2, pareja3, pareja4, pareja5];
const listaDeEspera = [];
let proximoId = 6;

// Prueba de los métodos con los primeros resultados
pareja1.registrarVictoria();
pareja2.registrarDerrota();
pareja3.registrarVictoria();
pareja4.registrarDerrota();

console.log("RESULTADOS DE LOS PRIMEROS PARTIDOS");
for (const pareja of parejasInscriptas) {
  console.log(pareja.obtenerResumen());
}

// Funciones auxiliares
function pedirPareja() {
  const jugadorDerecha = prompt("Escribí el nombre del jugador de derecha:");
  const jugadorReves = prompt("Escribí el nombre del jugador de revés:");
  const categoria = prompt("Escribí la categoría de la pareja (por ejemplo: A, B o C):");

  if (!jugadorDerecha || !jugadorReves || !categoria) {
    alert("Tenés que escribir el nombre de los dos jugadores y la categoría.");
    return null;
  }

  const nuevaPareja = new Pareja(proximoId, jugadorDerecha, jugadorReves, categoria);
  proximoId++;
  return nuevaPareja;
}

function pedirIndice(mensaje) {
  const numero = Number(prompt(mensaje));

  if (Number.isInteger(numero) && numero >= 1 && numero <= parejasInscriptas.length) {
    return numero - 1;
  }

  alert("Ese número de pareja no existe.");
  return -1;
}

function buscarIndicePorNombre(lista, nombre) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].obtenerNombre() === nombre) {
      return i;
    }
  }

  return -1;
}

function armarListado(lista) {
  let texto = "";
  let numero = 1;

  for (const pareja of lista) {
    texto = texto + numero + ". " + pareja.obtenerResumen() + "\n";
    numero++;
  }

  return texto;
}

function cubrirPlaza() {
  if (listaDeEspera.length > 0) {
    const siguiente = listaDeEspera.shift();
    parejasInscriptas.push(siguiente);
    alert("La pareja " + siguiente.obtenerNombre() + " sale de la lista de espera y entra al torneo.");
  }
}

// Funciones del menú
function verParejas() {
  let texto = "PAREJAS INSCRIPTAS\n" + armarListado(parejasInscriptas);
  texto = texto + "\nLISTA DE ESPERA\n";

  if (listaDeEspera.length === 0) {
    texto = texto + "No hay parejas en espera.";
  } else {
    texto = texto + armarListado(listaDeEspera);
  }

  alert(texto);
}

function inscribirPareja() {
  const pareja = pedirPareja();

  if (pareja === null) {
    return;
  }

  if (parejasInscriptas.length < MAXIMO_PAREJAS) {
    parejasInscriptas.push(pareja);
    alert("La pareja " + pareja.obtenerNombre() + " quedó inscripta en el torneo.");
  } else {
    listaDeEspera.push(pareja);
    alert("El torneo está completo. La pareja " + pareja.obtenerNombre() + " pasa a la lista de espera.");
  }
}

function inscribirCabezaDeSerie() {
  const pareja = pedirPareja();

  if (pareja === null) {
    return;
  }

  parejasInscriptas.unshift(pareja);
  let mensaje = "La pareja cabeza de serie " + pareja.obtenerNombre() + " se agregó al principio.";

  if (parejasInscriptas.length > MAXIMO_PAREJAS) {
    const desplazada = parejasInscriptas.pop();
    listaDeEspera.unshift(desplazada);
    mensaje = mensaje + "\nLa pareja " + desplazada.obtenerNombre() + " pasa a la lista de espera.";
  }

  alert(mensaje);
}

function eliminarUltimaPareja() {
  if (parejasInscriptas.length === 0) {
    alert("No hay parejas inscriptas.");
    return;
  }

  const eliminada = parejasInscriptas.pop();
  alert("Se ha eliminado la pareja: " + eliminada.obtenerNombre());

  cubrirPlaza();
}

function eliminarPrimeraPareja() {
  if (parejasInscriptas.length === 0) {
    alert("No hay parejas inscriptas.");
    return;
  }

  const eliminada = parejasInscriptas.shift();
  alert("Se ha eliminado la pareja: " + eliminada.obtenerNombre());

  cubrirPlaza();
}

function buscarPareja() {
  const buscada = prompt("Escribí la pareja que querés buscar (por ejemplo: Yahela y Gina):");

  const indiceInscripta = buscarIndicePorNombre(parejasInscriptas, buscada);
  const indiceEspera = buscarIndicePorNombre(listaDeEspera, buscada);

  if (indiceInscripta !== -1) {
    alert("Está inscripta, es la pareja número " + (indiceInscripta + 1) + ":\n" +
      parejasInscriptas[indiceInscripta].obtenerResumen());
  } else if (indiceEspera !== -1) {
    alert("Está en la lista de espera, es la número " + (indiceEspera + 1) + ":\n" +
      listaDeEspera[indiceEspera].obtenerResumen());
  } else {
    alert("No se encontró esa pareja.");
  }
}

function modificarPareja() {
  verParejas();

  const indice = pedirIndice("Escribí el número de la pareja inscripta que querés modificar:");

  if (indice === -1) {
    return;
  }

  const nueva = pedirPareja();

  if (nueva === null) {
    return;
  }

  const anterior = parejasInscriptas[indice];
  parejasInscriptas.splice(indice, 1, nueva);
  alert("La pareja " + anterior.obtenerNombre() + " fue reemplazada por " + nueva.obtenerNombre());
}

function registrarResultado() {
  verParejas();

  const indice = pedirIndice("Escribí el número de la pareja que jugó el partido:");

  if (indice === -1) {
    return;
  }

  const pareja = parejasInscriptas[indice];
  const gano = confirm("¿Ganó la pareja " + pareja.obtenerNombre() + "?\n\nAceptar = ganó\nCancelar = perdió");

  if (gano) {
    pareja.registrarVictoria();
  } else {
    pareja.registrarDerrota();
  }

  alert("Resultado registrado:\n" + pareja.obtenerResumen());
}

// Menú principal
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
  "8. Registrar resultado de un partido\n" +
  "0. Salir";

let opcion = prompt(menu);

while (opcion !== "0" && opcion !== null) {
  switch (opcion) {
    case "1":
      verParejas();
      break;
    case "2":
      inscribirPareja();
      break;
    case "3":
      inscribirCabezaDeSerie();
      break;
    case "4":
      eliminarUltimaPareja();
      break;
    case "5":
      eliminarPrimeraPareja();
      break;
    case "6":
      buscarPareja();
      break;
    case "7":
      modificarPareja();
      break;
    case "8":
      registrarResultado();
      break;
    default:
      alert("Esa opción no es válida. Probá de nuevo.");
  }

  opcion = prompt(menu);
}

alert("Gracias por usar el organizador del torneo. Nos vemos en la cancha!");