import { salao } from '../negocio/salao.js'
import { linkDoWhatsapp } from '../integracoes/whatsapp.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'
import { marca } from '../componentes/marca.js'

const LINKS = [
  { href: '#cabelo', texto: 'Cabelo' },
  { href: '#unhas', texto: 'Unhas' },
  { href: '#precos', texto: 'Preços' },
  { href: '#sobrancelha', texto: 'Sobrancelha' },
  { href: '#onde-fica', texto: 'Onde fica' },
]
const links = () => LINKS.map(({ href, texto }) => html`<a href="${href}">${texto}</a>`)

export const cabecalho = () => html`
  <header class="cabecalho">
    <nav class="cabecalho__navegacao" aria-label="Principal">${links()}</nav>
    <a class="cabecalho__marca" href="#conteudo">${marca()}</a>
    <div class="cabecalho__acoes">
      <a class="cabecalho__icone" href="${salao.instagram.link}" target="_blank" rel="noopener noreferrer" aria-label="Instagram do salão">${icone('instagram', 22)}</a>
      <a class="cabecalho__icone" href="${linkDoWhatsapp()}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ${salao.whatsapp.exibicao}">${icone('whatsapp', 22)}</a>
      ${botao('Agendar', { icone: 'calendario', agendar: '' })}
    </div>
    <button type="button" class="cabecalho__menu" aria-label="Abrir menu">${icone('menu', 26)}</button>

    <dialog class="menu-celular" aria-label="Menu">
      <button type="button" class="menu-celular__fechar" aria-label="Fechar menu">${icone('fechar', 26)}</button>
      <nav aria-label="Menu">${links()}</nav>
      <div class="menu-celular__acoes">
        ${botao('Agendar horário', { estilo: 'claro', icone: 'calendario', agendar: '' })}
        ${botao(salao.whatsapp.exibicao, { estilo: 'linha', icone: 'whatsapp', href: linkDoWhatsapp() })}
        <a href="${salao.instagram.link}" target="_blank" rel="noopener noreferrer">@${salao.instagram.usuario}</a>
      </div>
    </dialog>
  </header>`

export function ligarCabecalho() {
  const menu = document.querySelector('.menu-celular')
  document.querySelector('.cabecalho__menu').addEventListener('click', () => menu.showModal())
  // Fechar, as seções e Agendar fecham o menu; WhatsApp e Instagram abrem outra aba e deixam ele como está.
  menu.addEventListener('click', ({ target }) => {
    if (target.closest('button, a[href^="#"]')) menu.close()
  })
}
