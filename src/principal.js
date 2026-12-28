import { ligarAgendamento } from './agendamento/agendamento.js'
import { ligarRevelar } from './componentes/revelar.js'
import { ligarBarraCelular } from './secoes/barra-celular.js'
import { ligarCabecalho } from './secoes/cabecalho.js'
import { ligarPrecos } from './secoes/precos.js'
import { ligarRodape } from './secoes/rodape.js'
import { ligarUnhas } from './secoes/unhas.js'

// A página já chega pronta (ver pagina.js). Aqui cada parte passa a responder ao toque; agendar vem primeiro, por ser o principal.
ligarAgendamento()
ligarCabecalho()
ligarUnhas()
ligarPrecos()
ligarBarraCelular()
ligarRodape()
ligarRevelar()
