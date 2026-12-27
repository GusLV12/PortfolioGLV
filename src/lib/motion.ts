export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const replay = (scene: Element) => {
  for (const animation of scene.getAnimations({ subtree: true })) {
    animation.currentTime = 0
    animation.play()
  }
}

// Cada elemento se activa una vez, cuando entra en pantalla
const setupInView = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        target.setAttribute('data-seen', '')
      }
    },
    { threshold: 0.35 },
  )
  document
    .querySelectorAll('[data-scene], [data-in-view]')
    .forEach((element) => observer.observe(element))
  document.addEventListener('astro:before-swap', () => observer.disconnect(), {
    once: true,
  })
}

const setupReplay = () =>
  document.querySelectorAll('[data-replay]').forEach((button) =>
    button.addEventListener('click', () => {
      const scene = button.closest('[data-scene]')
      if (scene) replay(scene)
    }),
  )

const setupFilter = () => {
  const root = document.querySelector('[data-filter]')
  if (!root) return
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-tech]')]
  const items = [...document.querySelectorAll<HTMLElement>('[data-stack]')]
  const groups = document.querySelectorAll<HTMLElement>('[data-project-group]')
  const status = root.querySelector('[data-filter-status]')
  let active = ''

  const apply = () => {
    for (const button of buttons)
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.tech === active),
      )
    for (const item of items) {
      const stack: string[] = JSON.parse(item.dataset.stack ?? '[]')
      item.hidden = Boolean(active) && !stack.includes(active)
    }
    for (const group of groups)
      group.hidden = !group.querySelector('[data-stack]:not([hidden])')
    const count = items.filter((item) => !item.hidden).length
    const command = document.querySelector('[data-filter-command]')
    if (command)
      command.textContent = active ? ` --tech ${active.toLowerCase()}` : ''
    if (status)
      status.textContent = active
        ? `${count} of ${items.length} projects use ${active}`
        : `Showing all ${items.length} projects`
  }

  for (const button of buttons)
    button.addEventListener('click', () => {
      const tech = button.dataset.tech ?? ''
      active = active === tech ? '' : tech
      if (reduced() || !document.startViewTransition) return apply()
      // Un clic durante la transición la interrumpe: no es un error
      document.startViewTransition(apply).ready.catch(() => {})
    })
}

// Luz que sigue al cursor en el borde de las tarjetas
const setupSpotlight = () => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
  document.querySelectorAll<HTMLElement>('.spotlight').forEach((card) =>
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - box.left}px`)
      card.style.setProperty('--my', `${event.clientY - box.top}px`)
    }),
  )
}

document.addEventListener('astro:page-load', () => {
  setupInView()
  setupReplay()
  setupFilter()
  setupSpotlight()
})
