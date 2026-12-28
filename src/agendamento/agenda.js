import { formatosDeUnha, linkDoPost, salao, tiposDeSobrancelha, unhas } from '../negocio/salao.js'
import { agoraNaCasa, dataPorExtenso, diaDaSemana, horaFalada, somarDias } from '../formatacao/datas.js'

const emMinutos = (hora) => Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3))
const emHora = (minutos) => `${String(Math.floor(minutos / 60)).padStart(2, '0')}:${String(minutos % 60).padStart(2, '0')}`

// Horários que dá para pedir em um dia; hoje, só os que ainda não passaram.
export function horariosDoDia(data, agora = agoraNaCasa()) {
  const { diasAbertos, abre, fecha } = salao.horarios
  if (data < agora.data || !diasAbertos.includes(diaDaSemana(data))) return []
  const horarios = []
  for (let minuto = emMinutos(abre); minuto < emMinutos(fecha); minuto += salao.agenda.intervaloEmMinutos) {
    if (data > agora.data || minuto > emMinutos(agora.hora)) horarios.push(emHora(minuto))
  }
  return horarios
}

// Confere com o relógio de agora: o pedido pode ficar aberto (ou guardado) até o horário escolhido passar.
export const horaVale = ({ data, hora }) => horariosDoDia(data).includes(hora)

// Um item por mês, com as semanas inteiras (de segunda a domingo) em que dá para marcar algum dia.
export function mesesDoCalendario(agora = agoraNaCasa()) {
  const ultimo = somarDias(agora.data, salao.agenda.diasParaFrente)
  const meses = []
  for (let segunda = somarDias(agora.data, -((diaDaSemana(agora.data) + 6) % 7)); segunda <= ultimo; segunda = somarDias(segunda, 7)) {
    const semana = Array.from({ length: 7 }, (_, coluna) => {
      const data = somarDias(segunda, coluna)
      return { data, coluna: coluna + 1, disponivel: data <= ultimo && horariosDoDia(data, agora).length > 0 }
    })
    if (!semana.some(({ disponivel }) => disponivel)) continue
    for (const dia of semana) {
      const mes = dia.data.slice(0, 7)
      if (meses.at(-1)?.mes !== mes) meses.push({ mes, dias: [] })
      meses.at(-1).dias.push(dia)
    }
  }
  return meses.filter(({ dias }) => dias.some(({ disponivel }) => disponivel))
}

// O que vai ser feito, com os detalhes que a pessoa escolheu.
function linhasDosServicos({ servicos, formato, modelo, sobrancelha }) {
  const temMao = servicos.some(({ id }) => id === 'mao')
  const formatoEscolhido = temMao && formatosDeUnha.find(({ id }) => id === formato)
  const unha = temMao && unhas.find(({ id }) => id === modelo)
  const tipo = servicos.some(({ id }) => id === 'sobrancelha') && tiposDeSobrancelha.find(({ id }) => id === sobrancelha)
  return [
    { rotulo: servicos.length > 1 ? 'Serviços' : 'Serviço', valor: servicos.map((servico) => servico.naMensagem ?? servico.nome).join(', ') },
    formatoEscolhido && { rotulo: 'Formato da unha', valor: formatoEscolhido.nome },
    unha && { rotulo: 'Cor ou modelo', valor: unha.nome, link: unha.codigo && linkDoPost(unha.codigo) },
    tipo && { rotulo: 'Tipo de sobrancelha', valor: tipo.nome },
  ].filter(Boolean)
}

export function textoDaMensagem({ data, hora, nome, observacao, ...escolhas }) {
  const linhas = [
    ...linhasDosServicos(escolhas),
    { rotulo: 'Dia', valor: dataPorExtenso(data) },
    { rotulo: 'Horário', valor: horaFalada(hora) },
    { rotulo: 'Nome', valor: nome.trim() },
    observacao.trim() && { rotulo: 'Observação', valor: observacao.trim() },
  ].filter(Boolean).map(({ rotulo, valor, link }) => `*${rotulo}:* ${valor}${link ? `, igual a esta: ${link}` : ''}`)
  return [`Oi! Quero agendar no ${salao.nome}.`, '', ...linhas, '', 'Esse horário está livre?'].join('\n')
}
