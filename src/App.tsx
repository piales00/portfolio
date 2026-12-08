import { useEffect, useState } from 'react'
import { Field } from './Field'
import { Ranger, Icon } from './Ranger'
import { Tmux } from './Tmux'
import { figlet } from './ascii'
import { tree, EMAIL } from './data'

const PIERO = figlet('PIERO')
const PEREZ = figlet('PEREZ', 1)

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -10% 0px' },
    )
    document.querySelectorAll('[data-r]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useActive(ids: string[]) {
  const [a, setA] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return a
}

function Big({ rows, cls }: { rows: string[]; cls?: string }) {
  return (
    <pre className={`fig ${cls ?? ''}`} style={{ ['--cols' as string]: rows[0].length }} aria-hidden>
      {rows.map((r, i) => (
        <span key={i} style={{ ['--i' as string]: i }}>
          {r}
        </span>
      ))}
    </pre>
  )
}

export default function App() {
  useReveal()
  const active = useActive(['nombre', 'proyectos', 'stack'])
  const year = new Date().getFullYear()

  return (
    <>
      <header className="manh" id="nombre">
        <span>PIERO(1)</span>
        <a className="mid mailh" href={`mailto:${EMAIL}?subject=Hola%20Piero`}>{EMAIL}</a>
        <span>PIERO(1)</span>
      </header>

      <main>
        <section className="hero">
          <Field />
          <h1 className="sr">Piero Pérez</h1>
          <Big rows={PIERO} />
          <Big rows={PEREZ} cls="acc" />

          <div className="man hero-man">
            <h2>NOMBRE</h2>
            <p className="lead">
              <b>piero</b> — desarrollador full-stack que construye sistemas multiagente, IA aplicada y producto, desde Lima.
            </p>
            <h2>SINOPSIS</h2>
            <p className="syn">
              <b>piero</b> [<u>--full-stack</u>] [<u>--ia</u>] [<u>--multiagente</u>] [<u>idea</u> ...]
            </p>
            <p className="try">
              Esta página obedece. Pulsa <kbd>:</kbd> y escribe <kbd>help</kbd>, o usa <kbd>j</kbd> <kbd>k</kbd> para moverte.
            </p>
          </div>
        </section>

        <section id="proyectos" className="sec">
          <div className="sec-h" data-r>
            <span className="tag">PROYECTOS</span>
            <h2>~/proyectos</h2>
            <p>Cuatro cosas que construí. Recórrelas como en ranger: pasa el cursor o usa Tab.</p>
          </div>
          <Ranger />
        </section>

        <section id="stack" className="sec">
          <div className="sec-h" data-r>
            <span className="tag">STACK</span>
            <h2>tree ~/stack</h2>
            <p>Con lo que trabajo a diario, agrupado como lo tengo en la cabeza.</p>
          </div>
          <div className="tree" data-r>
            <p className="t-root">~/stack</p>
            {tree.map((g, gi) => (
              <div key={g.dir} className="t-dir" style={{ ['--d' as string]: `${gi * 70}ms` }}>
                <p className="t-name">
                  <span className="t-br">{gi === tree.length - 1 ? '└── ' : '├── '}</span>
                  {g.dir}/
                </p>
                <ul>
                  {g.items.map(([s, label], ii) => (
                    <li key={s}>
                      <span className="t-br">
                        {gi === tree.length - 1 ? '    ' : '│   '}
                        {ii === g.items.length - 1 ? '└── ' : '├── '}
                      </span>
                      <Icon s={s} />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="t-sum">5 directorios, {tree.reduce((n, g) => n + g.items.length, 0)} archivos</p>
          </div>
        </section>

      </main>

      <footer className="manf">
        <span>piales00 1.0</span>
        <span>noviembre {year}</span>
        <span>PIERO(1)</span>
      </footer>
      <Tmux active={active} />
    </>
  )
}
