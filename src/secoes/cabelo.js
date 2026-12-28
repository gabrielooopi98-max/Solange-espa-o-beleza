import { servicos } from '../negocio/salao.js'
import { html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'

const NA_GRADE = ['corte', 'coloracao', 'luzes', 'reconstrucao', 'chapinha', 'hidratacao']

// Cada foto é a pessoa recortada: o quadro rosa vem do CSS e a cabeça passa por cima dele.
// O botão fica no canto, mas a área de toque é o serviço inteiro.
const servico = ({ id, nome, descricao, foto }) => html`
  <li class="servico" data-revelar>
    <div class="servico__foto"><img src="./fotos/${foto.imagem}" width="600" height="822" loading="lazy" alt="${foto.descricao}" /></div>
    <h3>${nome}</h3>
    <p>${descricao}</p>
    <button type="button" class="servico__agendar" aria-label="Agendar ${nome.toLowerCase()}" data-agendar="${id}">${icone('calendario', 20)}</button>
  </li>`

export const cabelo = () => html`
  <section class="cabelo" id="cabelo" aria-labelledby="titulo-cabelo">
    <div class="conteiner cabelo__grade">
      <div class="cabelo__chamada" data-revelar>
        <h2 class="titulo" id="titulo-cabelo">O que o seu cabelo está pedindo?</h2>
        <p>É só escolher e marcar o horário.</p>
      </div>
      <ul class="cabelo__servicos">${NA_GRADE.map((id) => servico(servicos.find((outro) => outro.id === id)))}</ul>
    </div>
  </section>`
