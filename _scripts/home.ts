import { createIcon, readIcons } from './icons/svg';

const icons = readIcons((require as any).context('./icons/home', false, /\.svg$/));

document.addEventListener("DOMContentLoaded", () => {
  // Va antes que main.ts, que pone los iconos comunes en los que sigan vacíos
  document.querySelectorAll<HTMLElement>("span.x-icon[data-icon]").forEach((el) => {
    const svg = icons[el.dataset.icon]
    if (svg) el.appendChild(createIcon(svg, el.dataset.size))
  })

  const marquee = document.querySelector('.marquee')
  if (!marquee) return
  const children = Array.from(marquee.children)
  marquee.append(...[...children].map(el => {
    const clone = el.cloneNode(true) as HTMLElement
    clone.setAttribute('aria-hidden', 'true')
    return clone
  }))
})
