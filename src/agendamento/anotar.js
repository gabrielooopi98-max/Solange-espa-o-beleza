// O que já foi escolhido, em letra miúda embaixo do nome. Sem texto, não aparece.
export function anotar(elemento, texto) {
  elemento.querySelector('small')?.remove()
  if (!texto) return
  const nota = document.createElement('small')
  nota.textContent = texto
  elemento.append(nota)
}
