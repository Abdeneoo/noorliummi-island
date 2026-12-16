// Noorliummi Island: the welcome page's buttons open the Settings page they name
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => showPage(b.dataset.go)));
