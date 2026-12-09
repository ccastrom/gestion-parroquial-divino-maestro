// Espera a que la página termine de cargar, incluido Bootstrap
document.addEventListener('DOMContentLoaded', function () {
  var CLAVE = 'novedades-vistas';
  var modal = document.getElementById('modalNovedades');
  var ultima = Number(modal.dataset.ultima);

  // Se marca como leída recién al cerrar con la X
  modal.addEventListener('hidden.bs.modal', function () {
    localStorage.setItem(CLAVE, ultima);
  });

  if (modal.dataset.auto === 'true' && ultima > Number(localStorage.getItem(CLAVE) || 0)) {
    bootstrap.Modal.getOrCreateInstance(modal).show();
  }
});
