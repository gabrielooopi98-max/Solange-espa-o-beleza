import { criar, html } from '../componentes/html.js'

export function etapaNome(passo, pedido, mudar) {
  const campos = criar(html`
    <div class="campos">
      <input id="campo-nome" type="text" autocomplete="name" autocapitalize="words" enterkeyhint="done" maxlength="60" aria-label="Seu nome" placeholder="Seu nome" />
      <button type="button" class="campos__recado">Deixar um recado</button>
    </div>`)
  const nome = campos.querySelector('input')
  const botao = campos.querySelector('button')
  const recado = criar(html`<textarea rows="3" maxlength="300" aria-label="Recado para o salão" placeholder="Tamanho do cabelo, se já tem química"></textarea>`)

  nome.value = pedido.nome
  nome.addEventListener('input', () => mudar({ nome: nome.value }))
  recado.value = pedido.observacao
  recado.addEventListener('input', () => mudar({ observacao: recado.value }))
  botao.addEventListener('click', () => {
    botao.replaceWith(recado)
    recado.focus()
  })

  if (pedido.observacao) botao.replaceWith(recado)
  passo.append(campos)
}
