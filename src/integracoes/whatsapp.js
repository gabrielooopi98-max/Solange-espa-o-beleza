import { salao } from '../negocio/salao.js'

export function linkDoWhatsapp(texto = `Oi! Vim pelo site do ${salao.nome}.`) {
  return `https://wa.me/${salao.whatsapp.numero}?text=${encodeURIComponent(texto)}`
}
