import { areas, formatosDeUnha, tiposDeSobrancelha, unhas } from '../negocio/salao.js'
import { dataPorExtenso, horaFalada, nomeDoMes } from '../formatacao/datas.js'
import { html } from '../componentes/html.js'

const nomeDe = (lista, id) => lista.find((item) => item.id === id)?.nome

// O pedido em poucas linhas: uma por área, com a foto dela, e a do dia.
export function resumoDoPedido({ servicos, formato, modelo, sobrancelha, data, hora }) {
  const tem = (id) => servicos.some((servico) => servico.id === id)
  const detalhes = {
    unhas: tem('mao') && [nomeDe(formatosDeUnha, formato), nomeDe(unhas, modelo)?.toLowerCase()].filter(Boolean).join(', '),
    sobrancelha: tem('sobrancelha') && nomeDe(tiposDeSobrancelha, sobrancelha),
  }

  const linha = ({ id, foto, servicos: daArea }) => html`
    <li>
      <img src="${id === 'unhas' && tem('mao') && modelo ? `./fotos/unhas/cores/${modelo}.webp` : `./fotos/precos/${id}-600.webp`}" width="56" height="56" alt="" style="object-position:${foto.foco}" />
      <p>${daArea.filter((servico) => tem(servico.id)).map(({ nome, naMensagem }) => naMensagem ?? nome).join(', ')}${detalhes[id] ? html`<small>${detalhes[id]}</small>` : ''}</p>
    </li>`

  return html`
    <ul class="resumo" aria-label="Seu pedido">
      ${areas.filter((area) => area.servicos.some(({ id }) => tem(id))).map(linha)}
      <li>
        <span class="resumo__dia" aria-hidden="true">${Number(data.slice(8))}</span>
        <p>${dataPorExtenso(data).split(',')[0]}, às ${horaFalada(hora)}<small>${Number(data.slice(8))} de ${nomeDoMes(data)}</small></p>
      </li>
    </ul>`
}
