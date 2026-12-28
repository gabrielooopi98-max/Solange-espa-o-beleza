import { formatosDeUnha, unhas as modelos } from '../negocio/salao.js'
import { amostras, centralizar, coresDaUnha } from '../componentes/cores-da-unha.js'
import { criar, html } from '../componentes/html.js'

const primeira = modelos[0]
const formatoDa = (unha) => formatosDeUnha.find(({ id }) => id === unha.formato)
const nomeDa = (unha) => `${formatoDa(unha).nome} ${unha.nome.toLowerCase()}`
const jeitoDa = (unha) => `${formatoDa(unha).jeito}.${unha.codigo ? '' : ' Foto ilustrativa.'}`

const fotoDa = ({ id, descricao, foco }, classe = '') => html`
  <img class="${classe}" src="./fotos/unhas/modelos/${id}-720.webp" srcset="./fotos/unhas/modelos/${id}-720.webp 720w, ./fotos/unhas/modelos/${id}-1200.webp 1200w" sizes="(min-width: 960px) 52vw, (min-width: 680px) 50vw, 100vw" width="1200" height="1500" loading="lazy" alt="${descricao}" ${foco ? html`style="object-position:${foco}"` : ''} />`

// A frase e a foto do fim são do reel de 04/04/2023. ⚠ Pedir a foto original.
export const unhas = () => html`
  <section class="unhas" id="unhas" aria-labelledby="titulo-unhas">
    <div class="unhas__escolher">
      <div class="conteiner unhas__quadro">
        <div class="unhas__chamada" data-revelar>
          <h2 class="titulo" id="titulo-unhas">Qual unha é a sua cara?</h2>
          <p>Escolha o formato, depois a cor.</p>
        </div>
        <div class="unhas__fotos" data-revelar>${fotoDa(primeira, 'visivel')}</div>
        <div class="unhas__escolha" data-revelar>
          <fieldset>
            <legend class="so-leitor">Formato da unha</legend>
            <div class="unhas__closes">
              ${formatosDeUnha.map(({ id, nome }) => html`
                <label>
                  <input type="radio" name="formato-na-mao" value="${id}" class="so-leitor" ${id === primeira.formato ? 'checked' : ''} />
                  <img src="./fotos/unhas/${id}-close.webp" width="300" height="400" loading="lazy" alt="" />
                  <span>${nome}</span>
                </label>`)}
            </div>
          </fieldset>
          <div class="unhas__escolhida" aria-live="polite">
            <p>${nomeDa(primeira)}</p>
            <p>${jeitoDa(primeira)}</p>
          </div>
          ${coresDaUnha({ formato: primeira.formato, escolhida: primeira.id, grupo: 'cor-na-mao', legendaOculta: true })}
        </div>
      </div>
    </div>

    <div class="conteiner">
      <div class="unhas__cuidado" data-revelar>
        <img src="./fotos/unhas/esterilizacao.webp" width="600" height="480" loading="lazy" alt="Alicate de unha sendo guardado no envelope de esterilização" />
        <p>Trabalhamos com material esterilizado e produtos de qualidade.</p>
      </div>
    </div>
  </section>`

export function ligarUnhas() {
  const secao = document.querySelector('.unhas')
  const fotos = secao.querySelector('.unhas__fotos')
  const fila = secao.querySelector('.cores-da-unha__fila')
  const [nome, jeito] = secao.querySelectorAll('.unhas__escolhida p')
  let atual = primeira
  // As fotos que já entraram na página, da escolhida há mais tempo para a de agora.
  const escolhidas = new Map([[primeira, fotos.firstElementChild]])
  const carregadas = new Set(escolhidas.values())

  // A foto só troca depois de carregar; até lá fica a anterior.
  const mostrarFoto = () => {
    const naTela = [...escolhidas.values()].findLast((foto) => carregadas.has(foto))
    for (const foto of fotos.children) foto.classList.toggle('visivel', foto === naTela)
  }

  const criarFoto = (unha) => {
    const foto = criar(fotoDa(unha))
    foto.addEventListener('load', () => {
      carregadas.add(foto)
      mostrarFoto()
    })
    fotos.append(foto)
    return foto
  }

  const escolher = (unha) => {
    if (unha.formato !== atual.formato) fila.innerHTML = html`${amostras(unha.formato, unha.id, 'cor-na-mao')}`
    atual = unha
    centralizar(fila)
    nome.textContent = nomeDa(unha)
    jeito.textContent = jeitoDa(unha)

    const foto = escolhidas.get(unha) ?? criarFoto(unha)
    escolhidas.delete(unha) // sai de onde estava e volta para o fim, como a de agora
    escolhidas.set(unha, foto)
    mostrarFoto()
  }

  secao.addEventListener('change', ({ target }) => {
    if (target.name === 'cor-na-mao') return escolher(modelos.find(({ id }) => id === target.value))
    // Ao mudar de formato, fica na mesma cor quando o outro formato também a tem.
    const doFormato = modelos.filter(({ formato }) => formato === target.value)
    escolher(doFormato.find((unha) => unha.nome === atual.nome) ?? doFormato[0])
  })

  // Ao recarregar, o navegador pode devolver a bolinha marcada antes, mas a foto volta para a primeira.
  for (const campo of secao.querySelectorAll('input')) campo.checked = campo.defaultChecked
}
