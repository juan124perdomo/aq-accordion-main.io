const buttons = document.querySelectorAll(".faq-button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // 1. Encontrar el contenedor de la pregunta
    const faq = button.closest(".faq-question");
    
    // 2. Alternar la clase 'active' para mostrar/ocultar el texto
    faq.classList.toggle("active");
    
    // 3. Cambiar el icono entre + y -
    const icon = button.querySelector("img");
    
    if (faq.classList.contains("active")) {
      icon.src = "assets/images/icon-minus.svg";
    } else {
      icon.src = "assets/images/icon-plus.svg";
    }
  });
});
