// Julián Cell — script.js
// 1) Calcula si el local está abierto ahora mismo
// 2) Anima las secciones al aparecer en pantalla

function actualizarEstadoHorario() {
  const filaLunSab = document.querySelector('.hours-card .row:nth-of-type(1) span:last-child');
  if (!filaLunSab) return;

  const ahora = new Date();
  const dia = ahora.getDay(); // 0 = domingo ... 6 = sábado
  const hora = ahora.getHours() + ahora.getMinutes() / 60;

  const esDiaLaboral = dia >= 1 && dia <= 6; // lunes a sábado
  const dentroDeHorario = hora >= 7 && hora < 18;
  const abierto = esDiaLaboral && dentroDeHorario;

  filaLunSab.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora';
  filaLunSab.classList.toggle('open', abierto);
  filaLunSab.classList.toggle('closed', !abierto);
}

function activarAnimacionAlEntrar() {
  const elementos = document.querySelectorAll('.card, .ticket, .prod, .banner-frame');

  elementos.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.style.opacity = '1';
        entrada.target.style.transform = 'translateY(0)';
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  elementos.forEach((el) => observador.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarEstadoHorario();
  activarAnimacionAlEntrar();
});
