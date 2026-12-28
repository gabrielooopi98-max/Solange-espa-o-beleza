// Datas circulam como texto "AAAA-MM-DD", sempre no fuso da casa (Goiânia = São Paulo).
const FUSO = 'America/Sao_Paulo'

const emUtc = (data) => new Date(`${data}T00:00:00Z`)
const paraTexto = (momento) => momento.toISOString().slice(0, 10)

export function agoraNaCasa(momento = new Date()) {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: FUSO, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(momento).map(({ type, value }) => [type, value]),
  )
  return { data: `${partes.year}-${partes.month}-${partes.day}`, hora: `${partes.hour}:${partes.minute}` }
}

export function somarDias(data, quantidade) {
  const momento = emUtc(data)
  momento.setUTCDate(momento.getUTCDate() + quantidade)
  return paraTexto(momento)
}

export const diaDaSemana = (data) => emUtc(data).getUTCDay()

const formatar = (data, opcoes) => new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC', ...opcoes }).format(emUtc(data))

export const dataPorExtenso = (data) => formatar(data, { weekday: 'long', day: 'numeric', month: 'long' })
export const dataCurta = (data) => formatar(data, { weekday: 'short', day: '2-digit', month: '2-digit' }).replace('.', '')
export const nomeDoMes = (data) => formatar(data, { month: 'long' })

// "09:30" vira "9h30"; "10:00", "10h"
export const horaFalada = (hora) => `${Number(hora.slice(0, 2))}h${hora.endsWith(':00') ? '' : hora.slice(3)}`
