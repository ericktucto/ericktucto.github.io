// Pasa los SVG de un require.context a { nombre: contenido }
export function readIcons(ctx: any): Record<string, string> {
  const icons: Record<string, string> = {};
  ctx.keys().forEach((key: string) => {
    icons[key.replace(/^\.\//, '').replace(/\.svg$/, '')] = ctx(key);
  });
  return icons;
}

export function createIcon(svg: string, size: string = '24px') {
  const wrapper = document.createElement('span');
  wrapper.innerHTML = svg;
  const i = wrapper.querySelector('svg');
  i.classList.add('inline-block');
  i.style.width = size;
  i.style.height = size;
  return i;
}
