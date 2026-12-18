import { createIcon, readIcons } from './svg';

// Iconos comunes: van en main.js y se descargan en todas las páginas.
// Los que solo usa el inicio están en ./home y los carga home.ts.
const icons = readIcons((require as any).context('./', false, /\.svg$/));

export default function (icon: string, size?: string) {
  if (!icons[icon]) {
    throw new Error(`No existe el icono "${icon}" en _scripts/icons`);
  }
  return createIcon(icons[icon], size);
}
