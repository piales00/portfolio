import { useEffect, useRef, useState, type ReactNode } from 'react'
import { projects, fetch, EMAIL } from './data'

const SECTIONS = ['nombre', 'proyectos', 'stack']

export function Tmux({ active }: { active: string }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [out, setOut] = useState<{ cmd: string; body: ReactNode } | null>(null)
  const [hist, setHist] = useState<string[]>([])
  const [hi, setHi] = useState(-1)
  const [clock, setClock] = useState('')
  const [copied, setCopied] = useState(false)
  const inRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Lima' }))
    tick()
    const i = setInterval(tick, 15000)
    return () => clearInterval(i)
  }, [])

  useEffect(() => {
    function key(e: KeyboardEvent) {
      const typing = (e.target as HTMLElement).closest('input, textarea')
      if (typing) return
      if (e.key === ':' || e.key === '/') {
        e.preventDefault()
        setOpen(true)
        setValue(e.key === '/' ? 'open ' : '')
      } else if (e.key === 'Escape') {
        setOut(null)
      } else if (e.key === 'j') scrollBy({ top: 120 })
      else if (e.key === 'k') scrollBy({ top: -120 })
      else if (e.key === 'g') scrollTo({ top: 0 })
      else if (e.key === 'G') scrollTo({ top: document.body.scrollHeight })
      else if (/^[1-3]$/.test(e.key)) go(SECTIONS[+e.key - 1])
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])

  useEffect(() => {
    if (open) inRef.current?.focus()
  }, [open])

  function go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function run(raw: string) {
    const cmd = raw.trim().replace(/^:/, '')
    if (!cmd) return
    setHist((h) => [cmd, ...h])
    setHi(-1)
    const [name, ...rest] = cmd.split(/\s+/)
    const arg = rest.join(' ').toLowerCase()
    let body: ReactNode
    switch (name.toLowerCase()) {
      case 'help':
      case 'h':
        body = (
          <dl className="kv">
            {[
              [':ls', 'lista los proyectos'],
              [':open <proyecto>', 'salta a su ventana'],
              [':neofetch', 'resumen del sistema'],
              [':tree', 'mi stack'],
              [':mail', 'escríbeme'],
              ['j / k · g / G', 'baja, sube, inicio, final'],
              ['1–3', 'salta a una sección'],
              ['esc', 'cierra este panel'],
            ].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        )
        break
      case 'ls':
        body = (
          <p className="ls">
            {projects.map((p) => (
              <button key={p.id} onClick={() => run(`open ${p.id}`)}>{p.id}/</button>
            ))}
          </p>
        )
        break
      case 'open':
      case 'cd':
      case 'man': {
        const p = projects.find((x) => arg && (x.id === arg || x.title.toLowerCase().includes(arg)))
        if (p) {
          go(p.id)
          dispatchEvent(new CustomEvent('ranger', { detail: p.id }))
          body = <p className="ok">→ {p.window}</p>
        } else body = <p className="err">{name}: no existe “{arg || '…'}”. Prueba :ls</p>
        break
      }
      case 'tree':
      case 'stack':
        go('stack')
        body = <p className="ok">→ ~/stack</p>
        break
      case 'neofetch':
      case 'whoami':
        body = (
          <dl className="kv">
            {fetch.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )
        break
      case 'mail':
      case 'contacto':
      case 'cat':
        body = (
          <p>
            <a href={`mailto:${EMAIL}?subject=Hola%20Piero`}>{EMAIL}</a> · <a href="https://github.com/piales00">github.com/piales00</a>
          </p>
        )
        break
      case 'q':
      case 'wq':
      case 'exit':
        body = <p className="err">No se puede salir de vim. Pero puedes escribirme: {EMAIL}</p>
        break
      case 'sudo':
        body = <p className="err">piero no está en el archivo sudoers. Este incidente será reportado.</p>
        break
      default:
        body = <p className="err">E492: no es un comando: {name}. Escribe :help</p>
    }
    setOut({ cmd, body })
  }

  function key(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Escape') {
      setOpen(false)
      setValue('')
    } else if (e.key === 'Enter') {
      run(value)
      setValue('')
      setOpen(false)
    } else if (e.key === 'ArrowUp' && hist.length) {
      e.preventDefault()
      const n = Math.min(hi + 1, hist.length - 1)
      setHi(n)
      setValue(hist[n])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const n = hi - 1
      setHi(n)
      setValue(n < 0 ? '' : hist[n])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const all = ['help', 'ls', 'neofetch', 'mail', ...projects.map((p) => `open ${p.id}`)]
      const m = all.find((c) => c.startsWith(value) && c !== value)
      if (m) setValue(m)
    }
  }

  return (
    <div className="tmux">
      {out && (
        <div className="panel" role="dialog" aria-label={`Salida de ${out.cmd}`}>
          <div className="panel-h">
            <span>:{out.cmd}</span>
            <button onClick={() => setOut(null)} aria-label="Cerrar">[esc]</button>
          </div>
          {out.body}
        </div>
      )}
      <div className="status">
        {open ? (
          <label className="cmdline">
            <span>:</span>
            <input
              ref={inRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={key}
              onBlur={() => !value && setOpen(false)}
              spellCheck={false}
              autoCapitalize="off"
              aria-label="Comando"
            />
          </label>
        ) : (
          <>
            <button className="sess" onClick={() => setOpen(true)}>[piero]</button>
            <nav>
              {SECTIONS.map((s, i) => (
                <a key={s} href={`#${s}`} className={active === s ? 'on' : ''}>
                  {i + 1}:{s}{active === s ? '*' : ''}
                </a>
              ))}
            </nav>
            <button className="hint" onClick={() => setOpen(true)}>
              escribe <b>:</b> para comandos
            </button>
            <button
              className={`copy ${copied ? 'done' : ''}`}
              onClick={() => {
                navigator.clipboard?.writeText(EMAIL).then(() => {
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1600)
                }, () => (location.href = `mailto:${EMAIL}`))
              }}
              aria-label={`Copiar ${EMAIL}`}
            >
              <span key={copied ? 'y' : 'n'}>{copied ? '✓ copiado' : EMAIL}</span>
            </button>
            <span className="clock">lima {clock}</span>
          </>
        )}
      </div>
    </div>
  )
}
