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