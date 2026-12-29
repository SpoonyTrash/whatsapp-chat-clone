// Solo cambia el icono decorativo al escribir. No envía ni almacena mensajes.
const composer = document.querySelector(".composer");
const input = document.querySelector(".composer-input");

if (composer && input) {
  const refreshDraft = () => {
    composer.classList.toggle("has-draft", input.value.trim().length > 0);
  };
  input.addEventListener("input", refreshDraft);
  refreshDraft();
}
