import * as ClipboardJS from 'clipboard'
import { youtube } from './helpers'

function createButton(): HTMLButtonElement {
  const $button = document.createElement("button");
  $button.classList.add("btn", "btn-copy");
  $button.innerText = "Copiar";
  return $button;
}

document.addEventListener("DOMContentLoaded", () => {
  const $video: HTMLDivElement = document.querySelector("#video");
  if ($video) {
    youtube($video.dataset.id)
  }
  const $textShare = (document.querySelector("#text__share") as HTMLSpanElement);
  $textShare.innerText = window.location.href
  document.querySelector("#action-share span.x-icon[data-icon=share-nodes]")
    .addEventListener("click", () => {
      if (navigator.share) {
        const $share = (document.querySelector("#action-share .container__share") as HTMLElement)
        $share.style.display = "none";
        navigator.share({
          text: (document.querySelector(".post-header h1") as HTMLElement).innerText,
          //text: "Vi este blog interesante 🤩",
          url: window.location.href,
          title: (document.querySelector(".post-header h1") as HTMLElement).innerText,
        });
        return;
      }
    });

  // `{% highlight %}` genera figure.highlight; los bloques con ``` generan
  // div.highlighter-rouge > div.highlight.
  document.querySelectorAll("figure.highlight, div.highlighter-rouge > div.highlight").forEach((el) => {
    const $button = createButton();
    el.appendChild($button);

    // Con números de línea el código va en td.code; si no, en el único <pre>.
    const $pre: HTMLPreElement = el.querySelector(".code pre") ?? el.querySelector("pre");

    new ClipboardJS($button, {
      text: () => {
        return $pre.innerText;
      }
    })
      .on('success', (e) => {
        const btn = (e.trigger as HTMLButtonElement);
        btn.innerText = "¡Copiado!";
        setTimeout(() => { btn.innerText = "Copiar" }, 1000);
      })
  });
});
