import { salao } from '../negocio/salao.js'
import { html } from '../componentes/html.js'
import { nomeDaCasa } from '../componentes/nome-da-casa.js'

// Curto de propósito: endereço, telefone e WhatsApp já estão logo acima, em "Onde fica".
export function rodape() {
  const { instagram, nome, fundacao } = salao

  return html`
    <footer class="rodape">
      ${nomeDaCasa('rodape__nome')}
      <a href="${instagram.link}" target="_blank" rel="noopener noreferrer">@${instagram.usuario}</a>
      <p>© <span class="rodape__ano">${new Date().getFullYear()}</span> ${nome}${fundacao ? ` · desde ${fundacao}` : ''}</p>
    </footer>`
}

// A página fica escrita no dia em que o site é publicado: o ano se acerta sozinho quando vira.
export function ligarRodape() {
  document.querySelector('.rodape__ano').textContent = new Date().getFullYear()
}
