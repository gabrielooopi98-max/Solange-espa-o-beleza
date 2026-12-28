import { defineConfig } from 'vite'

// Escreve no index.html a página que src/pagina.js monta.
function paginaNoHtml() {
  let servidor // o do `npm run dev`; ao publicar, não há
  return {
    name: 'pagina-no-html',
    configureServer(aberto) {
      servidor = aberto
    },
    async transformIndexHtml(html) {
      const { marcas } = await (servidor?.ssrLoadModule('/src/pagina.js') ?? import(new URL('./src/pagina.js', import.meta.url)))
      return Object.entries(marcas()).reduce((texto, [marca, valor]) => texto.replaceAll(`%${marca}%`, () => valor), html)
    },
    // Salvou um arquivo de src: o navegador busca a página de novo.
    hotUpdate({ file }) {
      if (this.environment.name !== 'client' || !file.endsWith('.js')) return
      this.environment.hot.send({ type: 'full-reload' })
      return []
    },
  }
}

// Embute o estilo no próprio HTML, para o celular não gastar outra viagem ao servidor antes de desenhar a página,
// e deixa a foto do banner passar na frente do JavaScript.
function estiloNoHtml() {
  return {
    name: 'estilo-no-html',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler: (html, { bundle }) =>
        html.replace('<script type="module"', '<script type="module" fetchpriority="low"').replace(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/, (_, arquivo) => {
          const estilo = String(bundle[arquivo].source).replaceAll('url(./', 'url(./assets/') // as fontes ficam em assets/
          delete bundle[arquivo]
          return `<style>${estilo}</style>`
        }),
    },
  }
}

export default defineConfig({
  base: './', // caminhos relativos: funciona em qualquer nome de repositório no GitHub Pages
  plugins: [paginaNoHtml(), estiloNoHtml()],
  build: { modulePreload: { polyfill: false } }, // há um arquivo só de JavaScript: nada para adiantar
})
