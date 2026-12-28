import { criar, html } from '../componentes/html.js'

// A unha ou o tipo de sobrancelha escolhido, com a foto e o botão de tirar. Sem escolha, a ficha sai.
export function mostrarFicha(lugar, escolhida, aoTirar) {
  const ficha = lugar.querySelector('.ficha-escolhida')
  if (!escolhida) return ficha?.remove()

  const { foto, largura, altura, rotulo, nome } = escolhida
  // Trocar a foto na mesma ficha deixa a antiga à vista até a nova carregar.
  if (ficha) {
    ficha.querySelector('img').src = foto
    ficha.querySelector('strong').textContent = nome
    return
  }

  const nova = criar(html`
    <p class="ficha-escolhida">
      <img src="${foto}" width="${largura}" height="${altura}" alt="" />
      <span>${rotulo} <strong>${nome}</strong></span>
      <button type="button">Tirar</button>
    </p>`)
  nova.querySelector('button').addEventListener('click', aoTirar)
  lugar.append(nova)
}
