// Mejora visual de la maqueta: abre la conversación por el mensaje más reciente.
// No envía mensajes, no usa servicios externos y no guarda información.
document.addEventListener("DOMContentLoaded", () => {
  const conversation = document.querySelector(".conversation");
  if (conversation) {
    conversation.scrollTop = conversation.scrollHeight;
  }
});
