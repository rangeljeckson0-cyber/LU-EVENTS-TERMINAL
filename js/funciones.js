// funciones.js - LU Events
// cosas que hemos visto en clase: var, alert, concatenación, funciones y comentarios.

// Usuario de prueba para iniciar sesión
var usuarioCorrecto = "aprendiz";
var claveCorrecta = "eventos2026";

// Se ejecuta al enviar el formulario del modal de inicio de sesión
function iniciarSesion() {
  var usuario = document.getElementById("loginUsuario").value;
  var clave = document.getElementById("loginClave").value;

  if (usuario == usuarioCorrecto && clave == claveCorrecta) {
    alert("Bienvenido " + usuario);
    // Se oculta el formulario y se muestra la tabla con el listado
    document.getElementById("formLogin").style.display = "none";
    document.getElementById("listado").style.display = "block";
  } else {
    alert("Usuario o contraseña incorrectos");
  }

  return false; // evita que la página se recargue
}

// Se ejecuta al enviar el formulario de registro
function registrarUsuario() {
  var nombre = document.getElementById("rNombre").value;
  var clave = document.getElementById("rClave").value;
  var confirmacion = document.getElementById("rClave2").value;

  if (clave == confirmacion) {
    alert("Registro exitoso. Bienvenido " + nombre);
    document.getElementById("formRegistro").reset(); // limpia el formulario
  } else {
    alert("Las contraseñas no coinciden");
  }

  return false;
}

// Se ejecuta al enviar el formulario de contacto
function enviarContacto() {
  var nombre = document.getElementById("cNombre").value;

  alert("Gracias " + nombre + ", recibimos tu mensaje. Te responderemos pronto.");
  document.getElementById("formContacto").reset();

  return false;
}
