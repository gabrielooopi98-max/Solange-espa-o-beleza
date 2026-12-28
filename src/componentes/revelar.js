// Ao rolar, cada bloco com data-revelar aparece uma vez só. O movimento está em estilos/movimento.css.
export function ligarRevelar() {
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, target } of entradas) {
        if (!isIntersecting) continue
        target.classList.add('revelado')
        observador.unobserve(target)
      }
    },
    // a margem enorme em cima faz contar também o que a pessoa pulou, por um link ou rolando depressa
    { rootMargin: '99999px 0px -8% 0px' },
  )
  // o que já está na tela não some para depois reaparecer
  for (const bloco of document.querySelectorAll('[data-revelar]')) {
    if (bloco.getBoundingClientRect().top < window.innerHeight) bloco.classList.add('revelado')
    else observador.observe(bloco)
  }
  document.documentElement.classList.add('revelar-ativo')
}
