import { html } from './html.js'

const DESENHOS = {
  seta: html`<path d="M4 12h15M13 6l6 6-6 6" />`,
  voltar: html`<path d="M20 12H5M11 6l-6 6 6 6" />`,
  calendario: html`<path d="M4 9.5h16M8 3v4M16 3v4M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5zM9 14.5l2 2 4-4" />`,
  local: html`
    <path d="M12 21c4.5-4.6 7-8.1 7-11.2A7 7 0 0 0 5 9.8C5 12.9 7.5 16.4 12 21z" />
    <circle cx="12" cy="9.8" r="2.5" />`,
  menu: html`<path d="M3 7h18M3 12h18M3 17h18" />`,
  fechar: html`<path d="M5 5l14 14M19 5L5 19" />`,
  abrir: html`<path d="M6 9.5l6 6 6-6" />`,
  certo: html`<path d="M5 12.5l4.5 4.5L19 7.5" />`,
  instagram: html`
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="16.9" cy="7.1" r=".6" fill="currentColor" />`,
  whatsapp: html`
    <path d="M3.6 20.4l1.2-4.3a8.4 8.4 0 1 1 3.2 3.1z" />
    <path fill="currentColor" stroke="none" d="M8.7 7.6c.5-.4.9-.2 1.1.2l.6 1.4c.1.3 0 .5-.6 1.2.8 1.5 1.9 2.4 3.4 3 .7-.8.9-1 1.2-.9l1.5.7c.5.3.5.5.3 1-.4 1.1-1.4 1.5-2.4 1.3-3-.6-5.5-3-6.1-5.8-.2-.9.3-1.6 1-2.1z" />`,
}

export const icone = (nome, tamanho = 18) => html`
  <svg width="${tamanho}" height="${tamanho}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${DESENHOS[nome]}</svg>`
