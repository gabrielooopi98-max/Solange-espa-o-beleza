import { linkDoWhatsapp } from '../integracoes/whatsapp.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'

export const barraCelular = () => html`
  <div class="barra-celular" inert>
    ${botao('Agendar', { icone: 'calendario', agendar: '' })}
    ${botao('WhatsApp', { estilo: 'linha', icone: 'whatsapp', href: linkDoWhatsapp() })}
  </div>`

// Só aparece depois que os botões do banner saem da tela, para não repetir os mesmos dois.
export function ligarBarraCelular() {
  const barra = document.querySelector('.barra-celular')
  const observador = new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) => {
    const visivel = !isIntersecting && boundingClientRect.top < 0
    barra.classList.toggle('barra-celular--visivel', visivel)
    barra.inert = !visivel
  })
  observador.observe(document.querySelector('.banner__acoes'))
}
