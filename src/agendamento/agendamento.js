import { abrirPainel } from './painel.js'

// O pedido fica guardado aqui: fechar sem querer não apaga o que a pessoa escolheu.
const pedido = { servicos: [], formato: '', modelo: '', sobrancelha: '', data: '', hora: '', nome: '', observacao: '' }
let tirarPainel = null

const mostrar = () => {
  tirarPainel ??= abrirPainel(pedido, fechar)
}
const esconder = () => {
  tirarPainel?.()
  tirarPainel = null
}

function fechar() {
  esconder()
  if (history.state?.painel) history.back()
}

// Qualquer botão com data-agendar abre a tela de agendar. O valor são os serviços que já entram marcados ("mao pe");
// data-tipo é o tipo de sobrancelha escolhido na página.
export function ligarAgendamento() {
  document.addEventListener('click', ({ target }) => {
    const botao = target.closest('[data-agendar]')
    if (!botao) return
    const { agendar, tipo } = botao.dataset
    pedido.servicos = [...new Set([...pedido.servicos, ...agendar.split(' ').filter(Boolean)])]
    if (tipo) pedido.sobrancelha = tipo
    // Abrir cria uma entrada no histórico, para o botão voltar do celular fechar o painel em vez de sair do site.
    history.pushState({ painel: true }, '')
    mostrar()
  })
  window.addEventListener('popstate', () => (history.state?.painel ? mostrar() : esconder()))

  if (history.state?.painel) history.replaceState(null, '') // recarregou com o painel aberto: começa pela página
}
