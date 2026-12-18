const STORAGE_KEY = "theme";

type Choice = "light" | "system" | "dark";

// Solo "light" y "dark" se guardan; "system" es no tener nada guardado.
// Cualquier otro valor (guardado a mano o corrupto) cuenta como "system".
function readChoice(): Choice {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function saveChoice(choice: Choice) {
  try {
    if (choice === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, choice);
    }
  } catch {
    // Modo privado o almacenamiento bloqueado: la elección vale solo para esta página.
  }
}

export function loadTheme() {
  const buttons = document.querySelectorAll<HTMLButtonElement>("button[data-theme-choice]");
  if (buttons.length === 0) return;

  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  let choice = readChoice();

  // data-theme siempre lleva el tema ya resuelto, nunca "system".
  const apply = () => {
    root.dataset.theme = choice === "system" ? (systemDark.matches ? "dark" : "light") : choice;
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === choice));
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      choice = button.dataset.themeChoice as Choice;
      saveChoice(choice);
      apply();
    });
  });

  // Con una elección explícita el sistema no cuenta.
  systemDark.addEventListener("change", () => {
    if (choice === "system") apply();
  });

  apply();
}
