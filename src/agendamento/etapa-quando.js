import { salao } from '../negocio/salao.js'
import { dataPorExtenso, horaFalada, nomeDoMes } from '../formatacao/datas.js'
import { criar, html } from '../componentes/html.js'
import { horariosDoDia, horaVale, mesesDoCalendario } from './agenda.js'

const SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

const botaoDoDia = ({ data, coluna, disponivel }, escolhido) => html`
  <button type="button" value="${data}" style="grid-column:${coluna}" aria-label="${dataPorExtenso(data)}" aria-pressed="${data === escolhido}" ${disponivel ? '' : 'disabled'}>${Number(data.slice(8))}</button>`

const calendario = (escolhido) => html`
  <div class="cartao calendario">
    <div class="calendario__semana" aria-hidden="true">${SEMANA.map((dia) => html`<span>${dia}</span>`)}</div>
    ${mesesDoCalendario().map(({ mes, dias }) => html`
      <div role="group" aria-labelledby="mes-${mes}">
        <h3 id="mes-${mes}">${nomeDoMes(dias[0].data)}</h3>
        <div class="calendario__dias">${dias.map((dia) => botaoDoDia(dia, escolhido))}</div>
      </div>`)}
  </div>`

const horariosDe = (data, periodos) => html`
  <div class="cartao horarios">
    <div class="dia-escolhido">
      <strong>${Number(data.slice(8))}</strong>
      <p>${dataPorExtenso(data).split(',')[0]}<small>${nomeDoMes(data)}</small></p>
      <button type="button" aria-label="Trocar o dia">Trocar</button>
    </div>
    ${periodos.length > 1 ? html`<div class="periodos" role="group" aria-label="Período">${periodos.map(({ nome }) => html`<button type="button" value="${nome}">${nome}</button>`)}</div>` : ''}
    <div class="horarios__lista" role="group"></div>
  </div>`

const marcar = (botoes, valor) => {
  for (const botao of botoes) botao.setAttribute('aria-pressed', botao.value === valor)
}

// Uma escolha por vez: primeiro o calendário; com o dia escolhido, ele dá lugar aos horários.
export function etapaQuando(passo, pedido, mudar) {
  const horaEscolhida = () => (horaVale(pedido) ? pedido.hora : '')
  let periodo = horaEscolhida() >= '12:00' ? 'Tarde' : 'Manhã'
  let naTela = []

  const trocar = (...novos) => {
    for (const antigo of naTela) antigo.remove()
    passo.append(...novos)
    naTela = novos
  }

  const mostrarCalendario = () => {
    const cartao = criar(calendario(pedido.data))
    cartao.addEventListener('click', ({ target }) => {
      if (!target.value) return
      const hora = horaEscolhida()
      mudar({ data: target.value, hora: horariosDoDia(target.value).includes(hora) ? hora : '' })
      mostrarHorarios()
    })
    trocar(cartao)
  }

  const mostrarHorarios = () => {
    const horarios = horariosDoDia(pedido.data)
    if (horarios.length === 0) return mostrarCalendario()

    const periodos = [
      { nome: 'Manhã', horas: horarios.filter((hora) => hora < '12:00') },
      { nome: 'Tarde', horas: horarios.filter((hora) => hora >= '12:00') },
    ].filter(({ horas }) => horas.length > 0)
    const cartao = criar(horariosDe(pedido.data, periodos))
    const lista = cartao.querySelector('.horarios__lista')

    const mostrarPeriodo = () => {
      const { nome, horas } = periodos.find((outro) => outro.nome === periodo) ?? periodos[0]
      lista.setAttribute('aria-label', `Horários: ${nome}`)
      lista.innerHTML = html`${horas.map((hora) => html`<button type="button" value="${hora}">${horaFalada(hora)}</button>`)}`
      marcar(lista.children, pedido.hora)
      marcar(cartao.querySelectorAll('.periodos button'), nome)
    }

    cartao.addEventListener('click', ({ target }) => {
      if (target.closest('.dia-escolhido button')) mostrarCalendario()
      if (target.closest('.periodos button')) {
        periodo = target.value
        mostrarPeriodo()
      }
      if (target.closest('.horarios__lista button')) {
        mudar({ hora: target.value })
        marcar(lista.children, target.value)
      }
    })
    mostrarPeriodo()
    trocar(cartao, ...(salao.horariosConfirmados ? [] : [criar(html`<p class="horarios__nota">Horários como estão no Instagram.</p>`)]))
  }

  mostrarHorarios()
}
