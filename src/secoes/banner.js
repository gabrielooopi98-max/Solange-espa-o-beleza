import { salao } from '../negocio/salao.js'
import { botao } from '../componentes/botao.js'
import { html } from '../componentes/html.js'
import { letreiro } from '../componentes/letreiro.js'
import { mecha } from '../componentes/mecha.js'

// Uma cliente da casa na frente do salão, que aparece bem leve, no vermelho da marca. Uma mecha dela sai do cabelo e escreve o nome.
// Banner "Cabelo", escolha do dono do projeto em 27/12/2026.
// ⚠ A cliente é do Instagram da casa (post de 11/04/2023): pedir a foto original e a autorização antes de publicar.
// ⚠ O salão é do reel de 24/02/2023 (CpDKRvsOzt_), três quadros juntados e sem as pessoas: pedir uma foto boa do espaço.
export const banner = () => html`
  <section class="banner" aria-labelledby="titulo-banner">
    <picture>
      <source media="(min-width: 900px)" srcset="./fotos/banner/salao.webp" width="1880" height="994" />
      <img class="banner__salao" src="./fotos/banner/salao-celular.webp" width="900" height="1513" alt="" />
    </picture>
    <picture>
      <source media="(min-width: 900px)" srcset="./fotos/banner/cabelo.webp" width="1430" height="1346" />
      <img class="banner__foto" src="./fotos/banner/cabelo-celular.webp" width="1190" height="1120" alt="Cliente do salão de costas, com o cabelo comprido, cacheado nas pontas e com luzes cor de caramelo" fetchpriority="high" />
    </picture>
    <div class="banner__texto">
      <h1 id="titulo-banner">${mecha()}${letreiro()}<span class="so-leitor">${salao.nome}</span></h1>
      <p>Cabelo, unhas e sobrancelha na ${salao.endereco.titulo}, ${salao.endereco.emFrente}.</p>
      <div class="banner__acoes">
        ${botao('Agendar horário', { estilo: 'claro', icone: 'calendario', agendar: '' })}
        ${botao('Conhecer serviços', { estilo: 'linha', icone: 'seta', href: '#precos' })}
      </div>
    </div>
  </section>`
