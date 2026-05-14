function login() {
  const email = document.getElementById("email").value;
  const clave = document.getElementById("clave").value;
  const mensaje = document.getElementById("mensaje") ;

  // Datos de prueba
  const emailCorrecto = "adriana@gmail.com";
  const claveCorrecta = "12345";

  if (email === emailCorrecto && clave === claveCorrecta) {
    mensaje.style.color = "green";
    mensaje.textContent = "Acceso Permitido, Bienvenido, " + email ;
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "❌ Credenciales incorrectas, intentelo de nuevo.";
  }
}