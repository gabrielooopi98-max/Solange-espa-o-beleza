import { unhas } from '../negocio/salao.js'
import { html } from './html.js'

// As cores e os modelos de um formato: uma unha de cada foto, vista de perto.
export const amostras = (formato, escolhida, grupo) => unhas.filter((unha) => unha.formato === formato).map(({ id, nome }) => html`
  <label title="${nome}">
    <input type="radio" name="${grupo}" value="${id}" class="so-leitor" ${id === escolhida ? 'checked' : ''} />
    <img src="./fotos/unhas/cores/${id}.webp" width="200" height="200" loading="lazy" alt="" />
    <span class="so-leitor">${nome}</span>
  </label>`)

// Aparece na página e na tela de agendar; `grupo` separa as duas.
export const coresDaUnha = ({ formato, escolhida, grupo, legendaOculta }) => html`
  <fieldset class="cores-da-unha">
    <legend ${legendaOculta ? html`class="so-leitor"` : ''}>Cor ou modelo</legend>
    <div class="cores-da-unha__fila">${amostras(formato, escolhida, grupo)}</div>
  </fieldset>`

// No celular a fila rola de lado: a escolhida fica sempre à vista, com a próxima aparecendo.
export function centralizar(fila) {
  const amostra = fila.querySelector(':checked')?.parentElement
  fila.scrollLeft = amostra ? amostra.offsetLeft - (fila.clientWidth - amostra.offsetWidth) / 2 : 0
}
