import { salao } from '../negocio/salao.js'
import { html } from './html.js'
import { nomeDaCasa } from './nome-da-casa.js'

// Selo do logo + nome + subtítulo.
export const marca = () => html`
  <span class="marca">
    <img class="marca__selo" src="./logo.webp" width="204" height="204" alt="" />
    <span class="marca__texto">
      ${nomeDaCasa('marca__nome')}
      <span class="marca__subtitulo" aria-hidden="true">${salao.subtitulo} · ${salao.endereco.cidade}</span>
    </span>
    <span class="so-leitor">${salao.nome}, ${salao.endereco.cidade}</span>
  </span>`
