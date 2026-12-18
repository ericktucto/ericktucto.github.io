import './tailwind.css';
import './styles.sass';
import { monthToSpanish } from './src/utils/datetime';
import load from './icons/load';
import ClipboardJS from 'clipboard';
import { copy } from './helpers';
import { loadForm } from './src/contact';
import { loadFontSize } from './src/font-size';
import { loadTheme } from './src/theme';

document.addEventListener('DOMContentLoaded', () => {
  loadForm()
  loadFontSize()
  loadTheme()
  const activedLink = (document.querySelector("#links") as HTMLElement).dataset.actived

  document.querySelectorAll("#links a[data-link]").forEach((a: HTMLAnchorElement) => {
    if (a.dataset.link === activedLink) {
      a.classList.add("actived")
    }
  })

  const links = document.querySelectorAll('a[data-scroll]')
  links.forEach((link) => {
    link.addEventListener('click', (evt) => {
      evt.preventDefault()
      const href = link.getAttribute('href')
      document.querySelector(href)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    })
  })
  document.querySelector("#btn-up").addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
  document.querySelectorAll("*[data-datees]").forEach((el: HTMLElement) => {
    monthToSpanish(el)
  });
  document.querySelectorAll("span.x-icon[data-icon]").forEach(async (el: HTMLSpanElement) => {
    try {
      if (el.children.length > 0) {
        return;
      }
      el.appendChild(load(el.dataset.icon, el.dataset.size));
      if (el.dataset.click) {
        copy(el)
      }
    } catch (e) {
      console.error(e);
    }
  });
  document.querySelectorAll("code.language-plaintext.highlighter-rouge")
    .forEach((el: HTMLElement) => {
      // Cada código necesita sus propios SVG: un nodo solo puede estar en un
      // lugar del DOM, y appendChild lo movería de un código al siguiente.
      const clipboardsvg = load("clipboard");
      const clipboardchecksvg = load("clipboard-check");
      const $span = document.createElement("span");
      const text = el.innerText;
      $span.appendChild(clipboardsvg);
      $span.classList.add("x-icon");
      $span.dataset.icon = "clipboard";
      el.appendChild($span);
      new ClipboardJS(el, { text: () => text })
        .on('success', (_) => {
          $span.innerHTML = '';
          $span.appendChild(clipboardchecksvg);
          setTimeout(() => {
            $span.innerHTML = '';
            $span.appendChild(clipboardsvg);
          }, 1000);
        })
    });
  document.querySelectorAll("*[data-imagebb]").forEach((e) => {
    console.log(e)
  })
})
