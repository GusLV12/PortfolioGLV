import { reduced } from './motion'

// Copiar comandos y correo
const setupCopy = () => {
  for (const button of document.querySelectorAll<HTMLElement>('[data-copy]')) {
    const label = button.querySelector('[data-copy-label]')
    const text = label?.textContent ?? ''
    let timer = 0
    button.addEventListener('click', async () => {
      let message = 'Copied'
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '')
      } catch {
        message = 'Copy failed'
      }
      if (label) label.textContent = message
      button.toggleAttribute('data-copied', message === 'Copied')
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        if (label) label.textContent = text
        button.removeAttribute('data-copied')
      }, 1600)
    })
  }
}

const palette = () =>
  document.querySelector<HTMLDialogElement>('dialog[data-palette]')

const togglePalette = () => {
  const dialog = palette()
  if (!dialog) return
  if (dialog.open) return dialog.close()
  // No se abre encima de otro diálogo, como el del CV
  if (document.querySelector('dialog[open]')) return
  const input = dialog.querySelector('input')!
  input.value = ''
  input.dispatchEvent(new Event('input'))
  dialog.showModal()
}

const setupPalette = () => {
  const dialog = palette()
  if (!dialog) return
  const input = dialog.querySelector('input')!
  const rows = [...dialog.querySelectorAll<HTMLElement>('li')]
  const empty = dialog.querySelector<HTMLElement>('[data-palette-empty]')!
  const visible = () =>
    rows
      .filter((row) => !row.hidden)
      .map((row) => row.firstElementChild as HTMLElement)

  document
    .querySelector('[data-palette-open]')
    ?.addEventListener('click', togglePalette)
  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().trim().split(/\s+/)
    for (const row of rows) {
      const text = row.textContent?.toLowerCase().split(/[^a-z]+/) ?? []
      row.hidden = !words.every((word) =>
        text.some((part) => part.startsWith(word)),
      )
    }
    empty.hidden = visible().length > 0
  })
  dialog.addEventListener('keydown', (event) => {
    const items = visible()
    if (event.key === 'Enter' && event.target === input) {
      event.preventDefault()
      return items[0]?.click()
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!step || !items.length) return
    event.preventDefault()
    // El campo de texto es la posición -1
    const next = items.indexOf(document.activeElement as HTMLElement) + step
    if (next < 0) input.focus()
    else items[next % items.length]!.focus()
  })
  dialog.addEventListener('click', (event) => {
    const target = event.target as Element
    // Clic fuera, o en una acción que lleva a otra parte
    if (target === dialog || target.closest('a')) dialog.close()
  })
  dialog
    .querySelector('[data-palette-theme]')
    ?.addEventListener('click', () => {
      const dark = document.documentElement.classList.contains('dark')
      localStorage.setItem('theme', dark ? 'light' : 'dark')
      window.applyTheme()
    })
}

// Cortina de código: cubre la pantalla, cambia de sección y sigue bajando
const GLYPHS = '{}[]()<>/=;:+*&|!?#$01'
const EASE = 'cubic-bezier(0.77, 0, 0.175, 1)'

const curtain = async (command: string, jump: () => void) => {
  const width = innerWidth < 640 ? 44 : 72
  const count = Math.ceil(innerWidth / width)
  const rows = Math.ceil(innerHeight / 22)
  const overlay = document.createElement('div')
  overlay.className = 'curtain'
  overlay.setAttribute('aria-hidden', 'true')
  const columns = Array.from({ length: count }, () => {
    const column = document.createElement('span')
    column.textContent = Array.from(
      { length: rows },
      () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
    ).join('\n')
    return column
  })
  const prompt = document.createElement('p')
  prompt.style.setProperty('--n', String(command.length))
  prompt.textContent = command
  overlay.append(...columns, prompt)
  document.body.append(overlay)

  // Cae primero al centro, donde está la flecha, y se abre a los lados
  const move = (from: string, to: string) =>
    Promise.all(
      columns.map(
        (column, i) =>
          column.animate(
            { transform: [`translateY(${from})`, `translateY(${to})`] },
            {
              duration: 420,
              delay: (Math.abs(i - (count - 1) / 2) / count) * 360,
              easing: EASE,
              fill: 'both',
            },
          ).finished,
      ),
    )
  try {
    await move('-101%', '0')
    jump()
    prompt.setAttribute('data-typing', '')
    await new Promise((resolve) => setTimeout(resolve, 480))
    prompt.remove()
    await move('0', '101%')
  } finally {
    overlay.remove()
  }
}

const setupCurtain = () => {
  const cue = document.querySelector<HTMLAnchorElement>('[data-cue]')
  const target = document.querySelector<HTMLElement>(cue?.hash || '#work')
  if (!cue || !target) return
  let running = false
  cue.addEventListener('click', async (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    if (running) return
    running = true
    const jump = () => {
      target.scrollIntoView({ behavior: 'instant' })
      const heading = target.querySelector<HTMLElement>('h2')
      heading?.setAttribute('tabindex', '-1')
      heading?.focus({ preventScroll: true })
    }
    if (reduced()) jump()
    else await curtain('$ cd ~/work', jump)
    running = false
  })
}

// Archivo y línea en las esquinas, como la barra de estado de un editor
const setupStatus = () => {
  const file = document.querySelector('[data-status-file]')
  const line = document.querySelector('[data-status-line]')
  if (!file || !line) return
  const sections = [...document.querySelectorAll<HTMLElement>('[data-file]')]
  const update = () => {
    const current = sections.findLast(
      (section) => section.getBoundingClientRect().top < innerHeight / 2,
    )
    file.textContent = current?.dataset.file ?? 'gustavo.ts'
    line.textContent = `Ln ${Math.floor(scrollY / 28) + 1}, Col 1`
  }
  update()
  addEventListener('scroll', update, { passive: true })
  document.addEventListener(
    'astro:before-swap',
    () => removeEventListener('scroll', update),
    { once: true },
  )
}

document.addEventListener('keydown', (event) => {
  if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k')
    return
  event.preventDefault()
  togglePalette()
})

document.addEventListener('astro:page-load', () => {
  setupCopy()
  setupPalette()
  setupCurtain()
  setupStatus()
})

console.log(
  '%c$ whoami%c\nGustavo Linares Villegas, Full Stack .NET Developer\n\nYou read the console, so we may get along: guslinaresv@gmail.com',
  'color:#f26a1b;font:700 16px monospace',
  'font:14px/1.6 monospace',
)
