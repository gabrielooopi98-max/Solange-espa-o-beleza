import { salao } from '../negocio/salao.js'

const busca = encodeURIComponent(salao.endereco.buscaNoMapa)

export const linkDaRota = `https://www.google.com/maps/dir/?api=1&destination=${busca}`
export const mapaIncorporado = `https://www.google.com/maps?q=${busca}&z=17&hl=pt-BR&output=embed`
