// Validación simple y feedback para el formulario de contacto

document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (!nombre || !email || !mensaje) {
      mostrarAlerta('Por favor, completa todos los campos.', 'danger');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      mostrarAlerta('El correo electrónico no es válido.', 'danger');
      return;
    }
    mostrarAlerta('¡Mensaje enviado correctamente!', 'success');
    form.reset();
  });

  function mostrarAlerta(mensaje, tipo) {
    let alerta = document.getElementById('alerta-form');
    if (!alerta) {
      alerta = document.createElement('div');
      alerta.id = 'alerta-form';
      form.prepend(alerta);
    }
    alerta.className = `alert alert-${tipo} mb-3`;
    alerta.textContent = mensaje;
    setTimeout(() => {
      alerta.remove();
    }, 3500);
  }
});
