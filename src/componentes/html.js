class Html extends String {}

const TROCAS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

function escrever(valor) {
  if (Array.isArray(valor)) return valor.map(escrever).join('')
  return valor instanceof Html ? valor : String(valor).replace(/[&<>"]/g, (letra) => TROCAS[letra])
}

// Monta um pedaço da página: html`<p>${texto}</p>`. O que vem dos dados entra protegido (aspas, & e < não quebram nada),
// listas são juntadas, e as quebras de linha entre as tags somem, para não virarem espaço na tela.
export const html = (partes, ...valores) =>
  new Html(String.raw({ raw: partes }, ...valores.map(escrever)).replace(/(^|>)\s*\n\s*(?=<|$)/g, '$1'))

// O mesmo pedaço já como elemento, para ligar os botões dele antes de pôr na página.
export function criar(pedaco) {
  const molde = document.createElement('template')
  molde.innerHTML = pedaco
  return molde.content.firstElementChild
}
