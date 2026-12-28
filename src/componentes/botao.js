import { html } from './html.js'
import { icone } from './icone.js'

// O botão do site inteiro, em forma de pétala. `cheio` e `claro` são a ação principal, com o ícone à direita;
// `linha` é a ação secundária, com o ícone à esquerda. Com `href` vira link; só os de fora abrem outra aba.
// `agendar` abre a tela de agendar já com esses serviços marcados (ver agendamento/agendamento.js).
export function botao(texto, { estilo = 'cheio', icone: desenho, href, agendar, tipo = 'button', classe = '' }) {
  const classes = `botao botao--${estilo} ${classe}`.trim()
  const rotulo = html`<span class="botao__texto">${texto}</span>`
  const conteudo = estilo === 'linha' ? html`${desenho ? icone(desenho) : ''}${rotulo}` : html`${rotulo}${icone(desenho, 20)}`

  if (!href) return html`<button type="${tipo}" class="${classes}" ${agendar === undefined ? '' : html`data-agendar="${agendar}"`}>${conteudo}</button>`
  return html`<a class="${classes}" href="${href}" ${href.startsWith('#') ? '' : html`target="_blank" rel="noopener noreferrer"`}>${conteudo}</a>`
}
