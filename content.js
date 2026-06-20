function inyectarEstiloTablero() {
  // Comprobamos si ya inyectamos nuestro estilo para no duplicarlo
  if (document.getElementById("mi-tablero-personalizado-css")) return;

  // Obtenemos la URL de tu imagen local en la extensión
  const imageUrl = chrome.runtime.getURL("mi-tablero.png");

  // Creamos un elemento <style>
  const style = document.createElement("style");
  style.id = "mi-tablero-personalizado-css";
  
  // Apuntamos exactamente al ::before que descubriste
  style.textContent = `
    cg-board::before {
      background-image: url("${imageUrl}") !important;
      background-size: cover !important;
    }
  `;

  // Lo metemos de cabeza en el <head> de Lichess
  document.head.appendChild(style);
  console.log("¡Estilo inyectado en cg-board::before!");
}

// Ejecutar al cargar
inyectarEstiloTablero();

// Lichess cambia de páginas internamente, nos aseguramos de que el estilo 
// se mantenga si la página se redibuja
const observer = new MutationObserver(() => {
  inyectarEstiloTablero();
});
observer.observe(document.body, { childList: true, subtree: true });