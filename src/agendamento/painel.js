import { salao, servicos as catalogo } from '../negocio/salao.js'
import { dataCurta, horaFalada } from '../formatacao/datas.js'
import { linkDoWhatsapp } from '../integracoes/whatsapp.js'
import { botao } from '../componentes/botao.js'
import { criar, html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'
import { nomeDaCasa } from '../componentes/nome-da-casa.js'
import { horariosDoDia, horaVale, textoDaMensagem } from './agenda.js'
import { anotar } from './anotar.js'
import { etapaNome } from './etapa-nome.js'
import { etapaQuando } from './etapa-quando.js'
import { etapaServicos } from './etapa-servicos.js'
import { resumoDoPedido } from './resumo-do-pedido.js'

const ETAPAS = [
  { rotulo: 'Serviço', titulo: 'O que você quer fazer?', montar: etapaServicos },
  { rotulo: 'Dia e hora', titulo: 'Quando é bom para você?', montar: etapaQuando },
  { rotulo: 'Nome', titulo: 'Como é seu nome?', montar: etapaNome },
]

// A foto da cliente do banner só aparece no computador.
const painel = () => html`
  <dialog class="agendamento" aria-label="Agendar no ${salao.nome}">
    <form class="agendamento__forma" novalidate>
      <div class="agendamento__topo">
        <button type="button" class="agendamento__voltar" aria-label="Voltar">${icone('voltar', 22)}</button>
        ${nomeDaCasa('agendamento__nome')}
        <ol class="agendamento__etapas">${ETAPAS.map(({ rotulo }) => html`<li><button type="button">${rotulo}</button></li>`)}</ol>
        <img class="agendamento__cliente" src="./fotos/banner/cabelo.webp" width="1430" height="1346" loading="lazy" alt="" />
      </div>

      <button type="button" class="agendamento__fechar">Fechar ${icone('fechar')}</button>

      <div class="agendamento__folha">
        <div class="agendamento__rolagem"></div>
        <div class="agendamento__rodape">
          <p class="agendamento__aviso" id="aviso-agendamento" role="status"></p>
          ${botao('Continuar', { icone: 'seta', tipo: 'submit' })}
        </div>
      </div>
    </form>
  </dialog>`

// Abre a tela de agendar por cima da página e devolve a função que tira ela de lá. As escolhas vão direto para o `pedido`.
export function abrirPainel(pedido, aoFechar) {
  const dialogo = criar(painel())
  const achar = (seletor) => dialogo.querySelector(seletor)
  const topo = achar('.agendamento__topo')
  const voltar = achar('.agendamento__voltar')
  const passos = [...dialogo.querySelectorAll('.agendamento__etapas button')]
  const rolagem = achar('.agendamento__rolagem')
  const aviso = achar('.agendamento__aviso')
  const continuar = achar('[type="submit"]')

  let etapa = pedido.servicos.length > 0 ? 1 : 0
  let enviado = false

  const servicos = () => catalogo.filter(({ id }) => pedido.servicos.includes(id))

  // Os três passos, no alto: o que já foi escolhido em cada um e até onde dá para ir.
  const mostrarAndamento = () => {
    const prontos = [servicos().length > 0, horaVale(pedido), pedido.nome.trim() !== '']
    const resumos = [
      servicos().map(({ nome }) => nome).join(', '),
      horaVale(pedido) && `${dataCurta(pedido.data)}, às ${horaFalada(pedido.hora)}`,
      pedido.nome.trim(),
    ]
    passos.forEach((passo, indice) => {
      passo.classList.toggle('feita', indice < etapa)
      if (indice === etapa) passo.setAttribute('aria-current', 'step')
      else passo.removeAttribute('aria-current')
      passo.disabled = !prontos.slice(0, indice).every(Boolean)
      anotar(passo, resumos[indice])
    })
  }

  const avisar = (erro) => {
    const texto = erro ?? (etapa === 2 ? 'O salão confirma o seu horário no WhatsApp.' : '')
    if (aviso.textContent !== texto) aviso.innerHTML = erro ? html`<strong>${erro}</strong>` : texto
    const campo = achar('#campo-nome')
    if (!campo) return
    campo.setAttribute('aria-invalid', Boolean(erro))
    if (!erro) return campo.removeAttribute('aria-describedby')
    campo.setAttribute('aria-describedby', aviso.id)
    campo.focus()
  }

  const mudar = (parte) => {
    Object.assign(pedido, parte)
    mostrarAndamento()
    avisar()
  }

  const mostrarEtapa = () => {
    if (etapa > 0) topo.prepend(voltar)
    else voltar.remove()

    const conteudo = criar(html`
      <div class="agendamento__passo">
        <h2 class="agendamento__titulo" tabindex="-1">${enviado ? 'Agora é só enviar' : ETAPAS[etapa].titulo}</h2>
        ${enviado ? html`<p class="agendamento__enviado">A mensagem já está escrita no WhatsApp. Toque em enviar e o salão responde por lá.</p>` : ''}
      </div>`)
    rolagem.replaceChildren(conteudo)
    if (!enviado) ETAPAS[etapa].montar(conteudo, pedido, mudar)
    if (etapa === 2 && horaVale(pedido)) conteudo.append(criar(resumoDoPedido({ ...pedido, servicos: servicos() })))

    const [texto, desenho] = etapa < 2 ? ['Continuar', 'seta'] : [enviado ? 'Abrir de novo' : 'Abrir no WhatsApp', 'whatsapp']
    continuar.firstElementChild.textContent = texto
    continuar.lastElementChild.outerHTML = icone(desenho, 20)

    mostrarAndamento()
    avisar()
    conteudo.firstElementChild.focus({ preventScroll: true })
    rolagem.scrollTop = 0
  }

  const irPara = (destino) => {
    if (destino === etapa && !enviado) return avisar()
    etapa = destino
    enviado = false
    mostrarEtapa()
  }

  const avancar = (evento) => {
    evento.preventDefault()
    const falta = [
      servicos().length === 0 && 'Escolha pelo menos um serviço.',
      !horaVale(pedido) && (horariosDoDia(pedido.data).length > 0 ? 'Escolha um horário.' : 'Escolha um dia.'),
      pedido.nome.trim() === '' && 'Escreva seu nome para o salão saber quem é.',
    ][etapa]
    if (falta) return avisar(falta)
    if (etapa < 2) return irPara(etapa + 1)
    // O horário pode ter passado enquanto a pessoa escrevia.
    if (!horaVale(pedido)) {
      irPara(1)
      return avisar('Esse horário já passou. Escolha outro.')
    }
    window.open(linkDoWhatsapp(textoDaMensagem({ ...pedido, servicos: servicos() })), '_blank', 'noopener')
    if (enviado) return
    enviado = true
    mostrarEtapa()
  }

  voltar.addEventListener('click', () => irPara(enviado ? etapa : etapa - 1))
  passos.forEach((passo, indice) => passo.addEventListener('click', () => irPara(indice)))
  achar('.agendamento__fechar').addEventListener('click', aoFechar)
  achar('form').addEventListener('submit', avancar)
  // O navegador também fecha sozinho, com a tecla Esc ou o gesto de voltar do Android: a página acompanha.
  dialogo.addEventListener('close', () => {
    if (dialogo.isConnected) aoFechar()
  })

  document.body.append(dialogo)
  dialogo.showModal()
  document.documentElement.classList.add('rolagem-travada')
  mostrarEtapa()

  return () => {
    dialogo.close() // antes de sair da página, para o foco voltar ao botão que abriu
    dialogo.remove()
    document.documentElement.classList.remove('rolagem-travada')
  }
}
