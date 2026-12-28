import { areas, tiposDeSobrancelha } from '../negocio/salao.js'
import { criar, html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'
import { anotar } from './anotar.js'
import { escolhaDaUnha } from './escolha-da-unha.js'
import { mostrarFicha } from './ficha-escolhida.js'

const cartao = ({ id, nome, foto, servicos }, escolhidos) => html`
  <section class="area">
    <h3>
      <button type="button" value="${id}" aria-controls="area-${id}">
        <img src="./fotos/precos/${id}-600.webp" width="600" height="800" alt="" style="object-position:${foto.foco}" />
        <span class="area__nome">${nome}</span>
        <span class="area__seta">${icone('abrir', 20)}</span>
      </button>
    </h3>
    <div class="area__aberta" id="area-${id}">
      <div class="area__servicos">
        ${servicos.map((servico) => html`
          <label class="servico-da-lista">
            <input type="checkbox" value="${servico.id}" class="so-leitor" ${escolhidos.includes(servico.id) ? 'checked' : ''} />
            <span class="servico-da-lista__nome">${servico.nome}</span>
            ${icone('certo', 16)}
          </label>`)}
      </div>
    </div>
  </section>`

// Um cartão por área. Tocar em um abre os serviços dele e fecha o outro, para a tela mostrar pouca coisa por vez.
// Sem preços aqui, a pedido do dono: eles mudam, e ficam só na seção de preços.
export function etapaServicos(passo, pedido, mudar) {
  const lista = criar(html`<div class="areas">${areas.map((area) => cartao(area, pedido.servicos))}</div>`)
  let aberta = areas.find(({ servicos }) => servicos.some(({ id }) => id === pedido.servicos.at(-1)))?.id

  // Fechada, a área mostra o que foi escolhido nela.
  const mostrarAreas = () => areas.forEach(({ id, servicos }, indice) => {
    const area = lista.children[indice]
    const escolhidos = servicos.filter((servico) => pedido.servicos.includes(servico.id))
    area.querySelector('h3 button').setAttribute('aria-expanded', id === aberta)
    area.querySelector('.area__aberta').hidden = id !== aberta
    anotar(area.querySelector('.area__nome'), id === aberta ? '' : escolhidos.map(({ nome }) => nome).join(', '))
  })

  // Com "Mão" marcada, dá para dizer o formato e a cor; com "Sobrancelha", aparece o tipo escolhido na página.
  const mostrarDetalhes = () => {
    const unhas = lista.querySelector('#area-unhas')
    const daMao = unhas.querySelector('.escolha-formato')
    if (!pedido.servicos.includes('mao')) daMao?.remove()
    else if (!daMao) escolhaDaUnha(unhas, pedido, mudar)

    const tipo = pedido.servicos.includes('sobrancelha') && tiposDeSobrancelha.find(({ id }) => id === pedido.sobrancelha)
    const ficha = tipo && { foto: `./fotos/sobrancelhas/${tipo.id}-480.webp`, largura: 480, altura: 533, rotulo: 'Tipo de sobrancelha:', nome: tipo.nome }
    mostrarFicha(lista.querySelector('#area-sobrancelha'), ficha, () => {
      mudar({ sobrancelha: '' })
      mostrarDetalhes()
    })
  }

  lista.addEventListener('change', ({ target }) => {
    if (target.type !== 'checkbox') return
    const outros = pedido.servicos.filter((id) => id !== target.value)
    mudar({ servicos: target.checked ? [...outros, target.value] : outros })
    mostrarDetalhes()
  })

  lista.addEventListener('click', ({ target }) => {
    const cabeca = target.closest('h3 button')
    if (!cabeca) return
    const alturaAntes = cabeca.getBoundingClientRect().top
    aberta = cabeca.value === aberta ? undefined : cabeca.value
    mostrarAreas()
    if (!aberta) return

    // Fechar a área de cima puxa a tocada para fora da tela: a rolagem compensa e, se a área não couber inteira, leva ela para o alto.
    const rolagem = lista.closest('.agendamento__rolagem')
    rolagem.scrollTop += cabeca.getBoundingClientRect().top - alturaAntes
    const janela = rolagem.getBoundingClientRect()
    const area = cabeca.closest('.area').getBoundingClientRect()
    if (area.top >= janela.top && area.bottom <= janela.bottom) return
    rolagem.scrollTo({ top: rolagem.scrollTop + area.top - janela.top - 14, behavior: 'smooth' })
  })

  passo.append(lista)
  mostrarAreas()
  mostrarDetalhes()
}
