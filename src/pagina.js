import { salao } from './negocio/salao.js'
import { html } from './componentes/html.js'
import { barraCelular } from './secoes/barra-celular.js'
import { banner } from './secoes/banner.js'
import { cabecalho } from './secoes/cabecalho.js'
import { cabelo } from './secoes/cabelo.js'
import { ondeFica } from './secoes/onde-fica.js'
import { precos } from './secoes/precos.js'
import { rodape } from './secoes/rodape.js'
import { sobrancelha } from './secoes/sobrancelha.js'
import { unhas } from './secoes/unhas.js'

const { nome, endereco, whatsapp, instagram } = salao

const pagina = () => html`
  <a class="pular-para-conteudo" href="#conteudo">Pular para o conteúdo</a>
  ${cabecalho()}
  <main id="conteudo" tabindex="-1">
    ${banner()}
    ${cabelo()}
    ${unhas()}
    ${precos()}
    ${sobrancelha()}
    ${ondeFica()}
  </main>
  ${rodape()}
  ${barraCelular()}`

// Para o Google saber que é um salão, onde fica e o telefone.
const dadosEstruturados = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: nome,
  telephone: `+${whatsapp.numero}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: endereco.titulo,
    addressLocality: endereco.cidade,
    addressRegion: endereco.uf,
    addressCountry: 'BR',
  },
  sameAs: [instagram.link],
}

// O que é escrito no index.html ao montar o site, no lugar de cada %MARCA% (ver vite.config.js).
// Assim a página já chega pronta ao celular, e principal.js só liga o que se mexe.
export const marcas = () => ({
  TITULO: html`${nome} · ${endereco.cidade}`,
  DESCRICAO: html`${nome}, na ${endereco.titulo}, ${endereco.bairro}, ${endereco.cidade}. Cabelo, unhas e sobrancelha. Escolha o serviço e marque pelo WhatsApp.`,
  WHATSAPP: whatsapp.exibicao,
  DADOS: JSON.stringify(dadosEstruturados),
  PAGINA: pagina(),
})
