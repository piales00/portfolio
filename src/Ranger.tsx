import { useEffect, useState } from 'react'
import { projects } from './data'
import { Shot } from './Shot'

function Icon({ s }: { s: string }) {
  return <i className="ico" style={{ ['--src' as string]: `url(/icons/${s}.svg)` }} aria-hidden />
}

export { Icon }

export function Ranger() {
  const [sel, setSel] = useState(0)
  const p = projects[sel]
  useEffect(() => {
    const f = (e: Event) => {
      const i = projects.findIndex((x) => x.id === (e as CustomEvent).detail)
      if (i >= 0) setSel(i)
    }
    addEventListener('ranger', f)
    return () => removeEventListener('ranger', f)
  }, [])

  return (
    <div className="ranger">
      <div className="r-path" aria-hidden>
        <span>piero@portfolio</span> ~/proyectos/<b>{p.window}</b>
        <span className="r-count">{sel + 1}/{projects.length}</span>
      </div>
      <ul className="r-list" role="listbox" aria-label="Proyectos">
        {projects.map((x, i) => (
          <li key={x.id} id={x.id} role="option" aria-selected={i === sel}>
            <button
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => setSel(i)}
              className={i === sel ? 'on' : ''}
            >
              <span className="r-name">{x.title}</span>
              <span className="r-kind">{x.kind}</span>
              <span className="r-year">{x.year}</span>
            </button>
            {i === sel && (
              <div className="r-inline">
                <Preview i={i} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="r-prev" aria-live="polite">
        <Preview key={p.id} i={sel} />
      </div>
    </div>
  )
}

function Preview({ i }: { i: number }) {
  const p = projects[i]
  return (
    <div className="pv">
      <div className="pv-media">
        {p.image ? (
          <Shot src={p.image} alt={`Captura de ${p.title}`} />
        ) : (
          <pre className="screen">
            {p.screen?.map((l, k) => (
              <span key={k} className={l.acc ? 'hl' : ''}>
                {l.t}
                {'\n'}
              </span>
            ))}
          </pre>
        )}
      </div>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <dl className="pv-meta">
        <div><dt>rol</dt><dd>{p.role}</dd></div>
        <div>
          <dt>stack</dt>
          <dd className="pv-stack">
            {p.icons.map((s) => <Icon key={s} s={s} />)}
            <span>{p.stack.join(' · ')}</span>
          </dd>
        </div>
      </dl>
      <div className="pv-links">
        {p.live && <a href={p.live} target="_blank" rel="noreferrer">ver en vivo ↗</a>}
        {p.href && <a href={p.href} target="_blank" rel="noreferrer">código ↗</a>}
      </div>
    </div>
  )
}
