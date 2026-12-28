import { salao } from '../negocio/salao.js'
import { linkDaRota, mapaIncorporado } from '../integracoes/mapa.js'
import { linkDoWhatsapp } from '../integracoes/whatsapp.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'
import { icone } from '../componentes/icone.js'

export function ondeFica() {
  const { endereco, telefone, whatsapp, horarios, horariosConfirmados, cuidado } = salao

  return html`
    <section class="onde-fica" id="onde-fica" aria-labelledby="titulo-onde-fica">
      <div class="conteiner onde-fica__quadro">
        <div data-revelar>
          <h2 class="titulo" id="titulo-onde-fica">${endereco.titulo}</h2>
          <p class="onde-fica__endereco"><strong>${endereco.referencia}</strong>${endereco.bairro}, ${endereco.cidade} – ${endereco.uf}</p>
        </div>

        <div class="onde-fica__mapa">
          <iframe title="Mapa: ${endereco.titulo}, ${endereco.bairro}" src="${mapaIncorporado}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        ${botao('Como chegar', { classe: 'onde-fica__rota', icone: 'local', href: linkDaRota })}

        <div class="onde-fica__dados" data-revelar>
          <h3>Horário</h3>
          <p class="onde-fica__horario">${horarios.dias},<br />${horarios.horas}</p>
          ${horariosConfirmados ? '' : html`<p class="onde-fica__aviso">Como está no Instagram. Confirme no WhatsApp antes de vir.</p>`}
          <ul>
            <li><a href="${linkDoWhatsapp()}" target="_blank" rel="noopener noreferrer">WhatsApp <strong>${whatsapp.exibicao}</strong></a></li>
            <li><a href="tel:+${telefone.numero}">Telefone <strong>${telefone.exibicao}</strong></a></li>
          </ul>
          <p class="onde-fica__cuidado">${icone('certo', 20)}${cuidado}</p>
        </div>
      </div>
    </section>`
}
