import { areas, precosConfirmados, salao } from '../negocio/salao.js'
import { emReais } from '../formatacao/precos.js'
import { linkDoWhatsapp } from '../integracoes/whatsapp.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'

// Onde há pacote (mão e pé), ele vem primeiro e os serviços sozinhos viram "Só mão", "Só pé".
const linhasDaArea = ({ servicos, pacote }) => {
  const linhas = servicos.map(({ id, nome, preco }) => ({ nome: pacote ? `Só ${nome.toLowerCase()}` : nome, servicos: [id], preco }))
  return pacote ? [pacote, ...linhas] : linhas
}

// O "a partir de" fica escrito uma vez, no alto da coluna; aqui ele vai só para quem usa leitor de tela.
const valor = (preco) => preco
  ? html`<span class="preco"><span class="so-leitor">, a partir de </span>${emReais(preco)}</span>`
  : html`<span class="preco preco--consulte"><span class="so-leitor">, </span>consulte</span>`

const linha = ({ nome, servicos, preco }) => html`
  <li><button type="button" data-agendar="${servicos.join(' ')}"><span>${nome}</span>${valor(preco)}${icone('seta', 16)}</button></li>`

const aba = ({ id, nome }, indice) => html`
  <button type="button" role="tab" id="aba-${id}" aria-controls="precos-${id}" aria-selected="${indice === 0}" tabindex="${indice === 0 ? 0 : -1}">${nome}</button>`

const fotoGrande = ({ id, foto }, indice) => html`
  <img class="${indice === 0 ? 'visivel' : ''}" src="./fotos/precos/${id}-600.webp" srcset="./fotos/precos/${id}-600.webp 600w, ./fotos/precos/${id}-1000.webp 1000w" sizes="(min-width: 700px) 38vw, 92vw" width="600" height="800" loading="lazy" alt="${foto.descricao}" style="object-position:${foto.foco}" />`

const lista = (area, indice) => html`
  <div class="precos__area precos__area--${area.id}" role="tabpanel" id="precos-${area.id}" aria-labelledby="aba-${area.id}" ${indice === 0 ? '' : 'hidden'}>
    <p class="precos__a-partir" aria-hidden="true">a partir de</p>
    <ul>${linhasDaArea(area).map(linha)}</ul>
  </div>`

// Uma aba por área: ela troca a foto grande e a lista.
export const precos = () => html`
  <section class="precos" id="precos" aria-labelledby="titulo-precos">
    <div class="conteiner precos__quadro">
      <div class="precos__chamada" data-revelar>
        <h2 class="titulo" id="titulo-precos">Serviços e preços</h2>
        <p>Toque no serviço para marcar.</p>
      </div>
      <div class="precos__abas" role="tablist" aria-labelledby="titulo-precos" data-revelar>${areas.map(aba)}</div>
      <div class="precos__fotos" data-revelar>${areas.map(fotoGrande)}</div>
      <div class="precos__listas" data-revelar>
        ${areas.map(lista)}
        <div class="precos__fim">
          ${precosConfirmados ? '' : html`<p>Preços como estão no Instagram do salão. Confirme no WhatsApp.</p>`}
          ${botao('Perguntar o valor', { estilo: 'linha', icone: 'whatsapp', href: linkDoWhatsapp(`Oi! Quero saber os valores no ${salao.nome}.`) })}
        </div>
      </div>
    </div>
  </section>`

export function ligarPrecos() {
  const secao = document.querySelector('.precos')
  const abas = [...secao.querySelectorAll('[role="tab"]')]
  const fotos = secao.querySelectorAll('.precos__fotos img')
  const listas = secao.querySelectorAll('[role="tabpanel"]')

  const mostrar = (atual) => abas.forEach((aba, indice) => {
    const escolhida = indice === atual
    aba.setAttribute('aria-selected', escolhida)
    aba.tabIndex = escolhida ? 0 : -1
    fotos[indice].classList.toggle('visivel', escolhida)
    listas[indice].hidden = !escolhida
  })

  abas.forEach((aba, indice) => {
    aba.addEventListener('click', () => mostrar(indice))
    // setas, Home e End andam entre as abas, como se espera de quem usa teclado
    aba.addEventListener('keydown', (evento) => {
      const destino = { ArrowRight: abas[indice + 1] ?? abas[0], ArrowLeft: abas.at(indice - 1), Home: abas[0], End: abas.at(-1) }[evento.key]
      if (!destino) return
      evento.preventDefault()
      mostrar(abas.indexOf(destino))
      destino.focus()
    })
  })
}
