import { tiposDeSobrancelha } from '../negocio/salao.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'

// no celular o primeiro ocupa a tela de lado a lado e usa um recorte deitado
const recorteDeitado = (id) => html`
  <source media="(max-width: 599px)" srcset="./fotos/sobrancelhas/${id}-larga-800.webp 800w, ./fotos/sobrancelhas/${id}-larga-1200.webp 1200w" sizes="100vw" />`

const tipo = ({ id, nome, jeito }, posicao) => html`
  <li data-revelar>
    <button type="button" data-agendar="sobrancelha" data-tipo="${id}">
      <picture>
        ${posicao === 0 ? recorteDeitado(id) : ''}
        <img src="./fotos/sobrancelhas/${id}-800.webp" srcset="./fotos/sobrancelhas/${id}-480.webp 480w, ./fotos/sobrancelhas/${id}-800.webp 800w" sizes="(min-width: 600px) 20vw, 50vw" width="800" height="889" loading="lazy" alt="" />
      </picture>
      <span class="sobrancelha__nome">${nome}</span>
      <span class="sobrancelha__jeito">${jeito}</span>
      ${icone('calendario')}
    </button>
  </li>`

// Título e frase saem da legenda do post de 23/01/2023.
// ⚠ A foto do salão é do Instagram da casa (07/02/2023): pedir a original e a autorização da cliente e da profissional.
export const sobrancelha = () => html`
  <section class="sobrancelha" id="sobrancelha" aria-labelledby="titulo-sobrancelha">
    <div class="sobrancelha__quadro">
      <div class="sobrancelha__chamada" data-revelar>
        <h2 class="titulo" id="titulo-sobrancelha">A sobrancelha certa destaca o seu olhar</h2>
        <p>Aspecto natural, desenho harmônico e atenção aos detalhes.</p>
      </div>
      <div class="sobrancelha__acoes" data-revelar>
        ${botao('Marcar sobrancelha', { estilo: 'claro', icone: 'calendario', agendar: 'sobrancelha' })}
        ${botao('Marcar buço', { estilo: 'linha', agendar: 'buco' })}
      </div>
      <img class="sobrancelha__salao" data-revelar src="./fotos/sobrancelha-no-salao.webp" width="1200" height="900" loading="lazy" alt="Profissional do salão desenhando a lápis a sobrancelha de uma cliente" />
      <ul class="sobrancelha__olhares" aria-label="Tipos de sobrancelha: toque em um para marcar">${tiposDeSobrancelha.map(tipo)}</ul>
    </div>
  </section>`
