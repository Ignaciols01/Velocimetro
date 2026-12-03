const btnIniciar = document.getElementById("iniciar");
const btnDetener = document.getElementById("detener");
const estado = document.getElementById("estado");
const textoLatitud = document.getElementById("latitud");
const textoLongitud = document.getElementById("longitud");
const textoVelocidad = document.getElementById("velocidad");

let socket = null;
let seguimiento = null;

function detener() {
  if (seguimiento !== null) {
    navigator.geolocation.clearWatch(seguimiento);
    seguimiento = null;
  }
  if (socket !== null) {
    const conexion = socket;
    socket = null;
    conexion.close();
  }
  btnIniciar.disabled = false;
  btnDetener.disabled = true;
}

function enviarPosicion(posicion) {
  textoLatitud.textContent = "Latitud: " + posicion.coords.latitude;
  textoLongitud.textContent = "Longitud: " + posicion.coords.longitude;

  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({
      latitud: posicion.coords.latitude,
      longitud: posicion.coords.longitude,
      timestamp: posicion.timestamp
    }));
  }
}

function errorUbicacion() {
  detener();
  estado.textContent = "No se pudo obtener la ubicación o se denegó el permiso";
}

btnDetener.addEventListener("click", () => {
  detener();
  estado.textContent = "Desconectado";
});

btnIniciar.addEventListener("click", () => {
  if (socket !== null) return;
  if (!navigator.geolocation) {
    estado.textContent = "Geolocalización no disponible";
    return;
  }

  btnIniciar.disabled = true;
  estado.textContent = "Conectando...";
  textoLatitud.textContent = "Latitud: -";
  textoLongitud.textContent = "Longitud: -";
  textoVelocidad.textContent = "Velocidad: -";

  let protocolo = "ws:";
  if (location.protocol === "https:") {
    protocolo = "wss:";
  }
  socket = new WebSocket(protocolo + "//" + location.host);

  socket.addEventListener("open", () => {
    estado.textContent = "Conectado";
    btnDetener.disabled = false;
    seguimiento = navigator.geolocation.watchPosition(enviarPosicion, errorUbicacion);
  });

  socket.addEventListener("close", () => {
    if (socket !== null) {
      detener();
      estado.textContent = "Conexión perdida";
    }
  });

  socket.addEventListener("error", () => {
    if (socket !== null) {
      detener();
      estado.textContent = "No se pudo conectar al servidor";
    }
  });
});