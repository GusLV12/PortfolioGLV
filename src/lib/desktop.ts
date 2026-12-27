import { reduced } from './motion'

const isDesktop = () => matchMedia('(min-width: 1024px)').matches
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'

const setupWindows = (root: HTMLElement) => {
  const area = root.querySelector<HTMLElement>('.desk-area')!
  const windows = [...root.querySelectorAll<HTMLElement>('[data-window]')]
  const find = (id: string) => windows.find((win) => win.dataset.window === id)
  const dock = (id?: string) =>
    document.querySelector<HTMLElement>(`[data-dock="${id}"]`)
  const closing = new Map<HTMLElement, Animation>()
  let top = 10

  const activate = (win: HTMLElement) => {
    if (win.hasAttribute('data-active')) return
    for (const other of windows)
      other.toggleAttribute('data-active', other === win)
    win.style.zIndex = String(++top)
  }

  const open = (id: string, focus = true) => {
    const win = find(id)
    if (!win) return
    closing.get(win)?.cancel()
    closing.delete(win)
    win.style.setProperty('--i', '0')
    win.setAttribute('data-open', '')
    dock(id)?.setAttribute('aria-expanded', 'true')
    activate(win)
    if (!isDesktop())
      win.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
    if (focus) win.focus({ preventScroll: true })
  }

  // La ventana se encoge hacia su botón de la barra
  const minimize = async (win: HTMLElement) => {
    const button = dock(win.dataset.window)
    win.removeAttribute('data-active')
    button?.setAttribute('aria-expanded', 'false')
    button?.focus({ preventScroll: true })
    if (!reduced() && button) {
      const from = win.getBoundingClientRect()
      const to = button.getBoundingClientRect()
      const dx = to.left + to.width / 2 - (from.left + from.width / 2)
      const dy = to.top + to.height / 2 - (from.top + from.height / 2)
      const animation = win.animate(
        { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0 },
        { duration: 240, easing: EASE },
      )
      closing.set(win, animation)
      try {
        await animation.finished
      } catch {
        return // se volvió a abrir a medio camino
      }
      closing.delete(win)
    }
    win.removeAttribute('data-open')
  }

  const toggleMax = (win: HTMLElement) => {
    const max = win.toggleAttribute('data-max')
    win
      .querySelector('[data-maximize]')
      ?.setAttribute('aria-pressed', String(max))
  }

  for (const win of windows) {
    win.addEventListener('pointerdown', () => activate(win))
    win.addEventListener('focusin', () => activate(win))
    win
      .querySelector('[data-minimize]')
      ?.addEventListener('click', () => minimize(win))
    win
      .querySelector('[data-maximize]')
      ?.addEventListener('click', () => toggleMax(win))

    const bar = win.querySelector<HTMLElement>('[data-drag]')!
    bar.addEventListener('dblclick', (event) => {
      if (isDesktop() && !(event.target as Element).closest('button'))
        toggleMax(win)
    })
    bar.addEventListener('pointerdown', (event) => {
      if (
        !isDesktop() ||
        event.button !== 0 ||
        win.hasAttribute('data-max') ||
        (event.target as Element).closest('button')
      )
        return
      const startX = event.clientX - win.offsetLeft
      const startY = event.clientY - win.offsetTop
      const move = (e: PointerEvent) => {
        win.setAttribute('data-dragging', '')
        // Siempre queda parte de la barra a la vista para poder recuperarla
        const x = Math.min(
          Math.max(e.clientX - startX, 120 - win.offsetWidth),
          area.clientWidth - 120,
        )
        const y = Math.min(
          Math.max(e.clientY - startY, 0),
          area.clientHeight - 40,
        )
        // En porcentaje, para que siga en su lugar si cambia el tamaño
        win.style.left = `${(x / area.clientWidth) * 100}%`
        win.style.top = `${(y / area.clientHeight) * 100}%`
      }
      const stop = () => {
        win.removeAttribute('data-dragging')
        bar.removeEventListener('pointermove', move)
      }
      bar.setPointerCapture(event.pointerId)
      bar.addEventListener('pointermove', move)
      bar.addEventListener('lostpointercapture', stop, { once: true })
    })
  }

  for (const button of document.querySelectorAll<HTMLElement>('[data-dock]'))
    button.addEventListener('click', () => {
      const win = find(button.dataset.dock ?? '')
      // La barra acompaña toda la página: desde abajo, primero se vuelve arriba
      const away = isDesktop() && scrollY > area.offsetHeight / 3
      if (away) scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
      if (!away && isDesktop() && win?.hasAttribute('data-active'))
        minimize(win)
      else open(button.dataset.dock ?? '')
    })

  return { open }
}

const goTo = (section: string) =>
  document
    .getElementById(section)
    ?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })

// Los paneles se apilan al bajar: si el foco llega a uno tapado, se vuelve a él
const setupStack = () => {
  const list = document.querySelector<HTMLElement>('[data-stack-list]')
  list?.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement
    const panel = target.closest<HTMLElement>('.showcase')
    if (
      !panel ||
      !target.matches(':focus-visible') ||
      getComputedStyle(panel).position !== 'sticky'
    )
      return
    let top = list.getBoundingClientRect().top + scrollY
    for (const item of list.children) {
      if (item === panel) break
      top += (item as HTMLElement).offsetHeight + 24
    }
    scrollTo({ top: top - 96 })
  })
}

const setupTabs = (root: HTMLElement) => {
  for (const group of root.querySelectorAll('[data-tabs]')) {
    const tabs = [...group.querySelectorAll<HTMLElement>('[role="tab"]')]
    const select = (tab: HTMLElement) => {
      for (const other of tabs) {
        const active = other === tab
        other.setAttribute('aria-selected', String(active))
        other.tabIndex = active ? 0 : -1
        const panel = document.getElementById(
          other.getAttribute('aria-controls') ?? '',
        )
        if (panel) panel.hidden = !active
      }
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab))
      tab.addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!step) return
        event.preventDefault()
        const next = tabs[(i + step + tabs.length) % tabs.length]!
        next.focus()
        select(next)
      })
    })
  }
}

const setupTerminal = (
  root: HTMLElement,
  open: (id: string, focus?: boolean) => void,
) => {
  const form = root.querySelector<HTMLFormElement>('[data-terminal]')
  if (!form) return
  const input = form.querySelector('input')!
  const output = form.querySelector<HTMLElement>('[data-output]')!
  const { projects, companies }: Record<'projects' | 'companies', string[]> =
    JSON.parse(form.dataset.terminal ?? '{}')
  const history: string[] = []
  let cursor = 0

  const print = (text: string, className = '') => {
    const line = document.createElement('p')
    line.textContent = text
    line.className = `whitespace-pre-wrap ${className}`
    output.append(line)
    output.scrollTop = output.scrollHeight
  }
  const show = (id: string, text: string) => () => {
    print(text)
    open(id, false)
  }

  const commands: Record<string, () => void> = {
    help: () =>
      print(
        'about      who I am\nprojects   what I have built\nwork       where I have worked\ncv         my resume\ncontact    how to reach me\ntheme      switch light / dark\nclear      clean the terminal',
      ),
    about: show('about', 'Opening about.md'),
    whoami: show('about', 'Gustavo Linares Villegas, Full Stack Developer'),
    projects: () => {
      print(projects.join('\n'))
      goTo('projects')
    },
    work: () => {
      print(companies.join('\n'))
      goTo('work')
    },
    cv: () => {
      print('Opening resume.pdf')
      openResume()
    },
    contact: show('contact', 'Opening contact.vcf'),
    'sudo hire gustavo': show('contact', 'Permission granted. Let us talk!'),
    theme: () => {
      const dark = document.documentElement.classList.contains('dark')
      localStorage.setItem('theme', dark ? 'light' : 'dark')
      window.applyTheme()
      print(`Theme: ${dark ? 'light' : 'dark'}`)
    },
    clear: () => output.replaceChildren(),
  }
  commands.ls = commands.projects!

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!command) return
    history.push(raw)
    cursor = history.length
    print(`guslv:~$ ${raw}`, 'text-muted-foreground')
    if (Object.hasOwn(commands, command)) commands[command]!()
    else print(`${command}: command not found. Type help to see the list.`)
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const { value } = input
    input.value = ''
    run(value)
  })
  output.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-run]')
    if (button) run(button.dataset.run ?? '')
  })
  input.addEventListener('keydown', (event) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    cursor = Math.min(Math.max(cursor + step, 0), history.length)
    input.value = history[cursor] ?? ''
  })
}

const setupClock = () => {
  const clock = document.querySelector('[data-clock]')
  if (!clock) return
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString('en-US', {
      timeZone: 'America/Mexico_City',
      hour: 'numeric',
      minute: '2-digit',
    })
  }
  tick()
  const interval = setInterval(tick, 1000)
  document.addEventListener(
    'astro:before-swap',
    () => clearInterval(interval),
    {
      once: true,
    },
  )
}

const openResume = () =>
  document.querySelector<HTMLDialogElement>('dialog[data-resume]')?.showModal()

const setupResume = () => {
  const viewer = document.querySelector<HTMLDialogElement>('[data-resume]')
  for (const link of document.querySelectorAll('[data-open-cv]'))
    link.addEventListener('click', (event) => {
      const { ctrlKey, metaKey, shiftKey } = event as MouseEvent
      if (ctrlKey || metaKey || shiftKey) return // pestaña nueva, como siempre
      event.preventDefault()
      openResume()
    })
  viewer
    ?.querySelector('[data-close-cv]')
    ?.addEventListener('click', () => viewer.close())
  const level = viewer?.querySelector('[data-zoom-level]')
  if (!viewer || !level) return
  let zoom = 1
  for (const button of viewer.querySelectorAll<HTMLElement>('[data-zoom]'))
    button.addEventListener('click', () => {
      zoom = Math.min(Math.max(zoom + Number(button.dataset.zoom), 0.5), 2)
      viewer.style.setProperty('--zoom', String(zoom))
      level.textContent = `${zoom * 100}%`
    })
}

// Marca en la barra la sección visible y oculta la flecha al empezar a bajar
const setupDock = () => {
  const links = [
    ...document.querySelectorAll<HTMLElement>('[data-section-link]'),
  ]
  const dock = document.querySelector('.dock')
  const cue = document.querySelector('[data-cue]')
  const update = () => {
    cue?.toggleAttribute('data-hidden', scrollY > 80)
    const current = links.find(({ dataset }) => {
      const box = document
        .getElementById(dataset.sectionLink ?? '')
        ?.getBoundingClientRect()
      return box && box.top < innerHeight / 2 && box.bottom > innerHeight / 2
    })
    for (const link of links)
      if (link === current) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    dock?.toggleAttribute('data-away', scrollY > innerHeight / 2)
  }
  update()
  addEventListener('scroll', update, { passive: true })
  document.addEventListener(
    'astro:before-swap',
    () => removeEventListener('scroll', update),
    { once: true },
  )
}

// Escribe el nombre, lo borra, escribe el apodo y vuelve a empezar
const setupTypedName = (root: HTMLElement) => {
  const heading = root.querySelector('[data-typed]')
  const toggle = root.querySelector('[data-typed-toggle]')
  if (!heading || reduced()) return
  const [name, nickname] = [...heading.querySelectorAll('[data-text]')].map(
    (text) => [...text.querySelectorAll<HTMLElement>('.char')],
  ) as [HTMLElement[], HTMLElement[]]

  let text = name
  let shown = name.length
  let erasing = true
  let paused = false
  let timer = 0

  const draw = () => {
    for (const char of [...name, ...nickname])
      char.removeAttribute('data-caret')
    text.forEach((char, i) => char.toggleAttribute('data-off', i >= shown))
    if (shown) text[shown - 1]!.setAttribute('data-caret', 'after')
    else text[0]!.setAttribute('data-caret', 'before')
  }

  const step = () => {
    let wait = erasing ? 45 : 85 + Math.random() * 60
    if (erasing && shown === 0) {
      erasing = false
      text[0]!.removeAttribute('data-caret')
      text = text === name ? nickname : name
      wait = 350
    } else {
      shown += erasing ? -1 : 1
      if (!erasing && shown === text.length) {
        erasing = true
        wait = text === name ? 5000 : 1600
      }
    }
    draw()
    timer = window.setTimeout(step, wait)
  }

  const update = () => {
    clearTimeout(timer)
    heading.toggleAttribute('data-idle', paused)
    if (!paused && !document.hidden) timer = window.setTimeout(step, 600)
  }

  draw()
  timer = window.setTimeout(step, 3000)
  toggle?.addEventListener('click', () => {
    paused = !paused
    toggle.setAttribute('aria-pressed', String(paused))
    document.documentElement.toggleAttribute('data-paused', paused)
    // En pausa siempre queda el nombre completo
    if (paused) {
      nickname.forEach((char) => char.setAttribute('data-off', ''))
      text = name
      shown = name.length
      erasing = true
      draw()
    }
    update()
  })
  document.addEventListener('visibilitychange', update)
  document.addEventListener(
    'astro:before-swap',
    () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    },
    { once: true },
  )
}

document.addEventListener('astro:page-load', () => {
  const root = document.querySelector<HTMLElement>('[data-desktop]')
  if (!root) return
  const { open } = setupWindows(root)
  setupTabs(root)
  setupTerminal(root, open)
  setupClock()
  setupResume()
  setupDock()
  setupTypedName(root)
  setupStack()
})
