function initApp() {
  const input = document.getElementById("my-input");
  const button = document.getElementById("my-button");
  const container = document.getElementById("paragraphs-container");

  if (!input || !button || !container) {
    throw new Error(
      "hw-07: Missing DOM elements. Check HTML ids: my-input, my-button, paragraphs-container.",
    );
  }

  // 1. Управляем видимостью кнопки при вводе текста
  input.addEventListener("input", () => {
    if (input.value.trim() !== "") {
      button.style.display = "block";
    } else {
      button.style.display = "none";
    }
  });

  // 2 и 3*. Обрабатываем клик по кнопке
  button.addEventListener("click", () => {
    if (input.value.trim() === "") return; // Защита от пустого ввода

    const newParagraph = document.createElement("p");
    newParagraph.textContent = input.value;
    container.appendChild(newParagraph);

    input.value = "";
    button.style.display = "none";

    const paragraphs = container.querySelectorAll("p");
    if (paragraphs.length > 5) {
      paragraphs[0].remove();
    }
  });
}

// Запуск в браузере
if (typeof window !== "undefined" && typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initApp);
}

// Экспорт для Jest
if (typeof module !== "undefined") {
  module.exports = { initApp };
}
