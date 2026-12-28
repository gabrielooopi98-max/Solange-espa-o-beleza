import { formatosDeUnha, unhas } from '../negocio/salao.js'
import { amostras, centralizar, coresDaUnha } from '../componentes/cores-da-unha.js'
import { criar, html } from '../componentes/html.js'
import { mostrarFicha } from './ficha-escolhida.js'

// Aparece na área Unhas quando "Mão" está marcada: primeiro o formato, depois a cor e, com a cor, a foto dela.
export function escolhaDaUnha(lugar, pedido, mudar) {
  const escolha = criar(html`
    <div class="escolha-formato">
      <fieldset>
        <legend>Formato da unha <small>Se já souber</small></legend>
        <div class="escolha-formato__formatos">
          ${formatosDeUnha.map(({ id, nome }) => html`
            <label><input type="radio" name="formato" value="${id}" class="so-leitor" ${id === pedido.formato ? 'checked' : ''} /><img src="./fotos/unhas/${id}-close.webp" width="300" height="400" alt="" />${nome}</label>`)}
        </div>
      </fieldset>
    </div>`)

  const mostrarCores = () => {
    if (!pedido.formato) return
    const fila = escolha.querySelector('.cores-da-unha__fila')
    if (fila) fila.innerHTML = html`${amostras(pedido.formato, pedido.modelo, 'cor')}`
    else escolha.append(criar(coresDaUnha({ formato: pedido.formato, escolhida: pedido.modelo, grupo: 'cor' })))
  }

  const mostrarEscolhida = () => {
    const fila = escolha.querySelector('.cores-da-unha__fila')
    if (fila) centralizar(fila)
    const unha = unhas.find(({ id }) => id === pedido.modelo)
    const ficha = unha && { foto: `./fotos/unhas/modelos/${unha.id}-720.webp`, largura: 720, altura: 900, rotulo: 'Igual a esta:', nome: unha.nome }
    mostrarFicha(escolha, ficha, () => {
      escolha.querySelector('[name="cor"]:checked').checked = false
      mudar({ modelo: '' })
      mostrarEscolhida()
    })
  }

  escolha.addEventListener('change', ({ target }) => {
    if (target.name === 'cor') mudar({ modelo: target.value })
    else {
      mudar({ formato: target.value, modelo: '' })
      mostrarCores()
    }
    mostrarEscolhida()
  })

  lugar.append(escolha)
  mostrarCores()
  mostrarEscolhida()
}
