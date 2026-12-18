const STORAGE_KEY = "font-size";
const MIN_LEVEL = -1;
const MAX_LEVEL = 3;

// Lo que no sea un entero dentro del rango (valor guardado a mano o corrupto)
// cuenta como el nivel por defecto.
function parseLevel(value: string | undefined): number {
  if (!/^-?\d+$/.test(value ?? "")) return 0;
  const level = Number(value);
  return level >= MIN_LEVEL && level <= MAX_LEVEL ? level : 0;
}

export function loadFontSize() {
  const buttons = document.querySelectorAll<HTMLButtonElement>("button[data-font-step]");
  // main.js se carga en todas las páginas, pero solo posts y proyectos tienen botones.
  if (buttons.length === 0) return;

  const root = document.documentElement;
  let level = parseLevel(root.dataset.fontSize);

  const refresh = () => {
    buttons.forEach((button) => {
      const step = Number(button.dataset.fontStep);
      button.disabled = (step < 0 && level <= MIN_LEVEL) || (step > 0 && level >= MAX_LEVEL);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const next = Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, level + Number(button.dataset.fontStep)));
      if (next === level) return;

      level = next;
      root.dataset.fontSize = String(level);
      try {
        localStorage.setItem(STORAGE_KEY, String(level));
      } catch {
        // Modo privado o almacenamiento bloqueado: el cambio vale solo para esta página.
      }
      refresh();
    });
  });

  refresh();
}
