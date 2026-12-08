export type Project = {
  id: string
  title: string
  window: string
  kind: string
  year: string
  text: string
  role: string
  stack: string[]
  icons: string[]
  href?: string
  live?: string
  image?: string
  screen?: { t: string; acc?: boolean }[]
}

export const projects: Project[] = [
  {
    id: 'masi',
    title: 'Masi',
    window: 'masi',
    kind: 'marketplace · Stellar',
    year: '2026',
    text: 'Marketplace de servicios para el hogar donde el pago queda retenido en un contrato Soroban hasta que apruebas el trabajo. El técnico recibe un adelanto para materiales y su reputación, respaldada por pagos reales, le pertenece a él.',
    role: 'Co-fundador · full-stack',
    stack: ['Rust · Soroban', 'React', 'Passkeys'],
    icons: ['rust', 'stellar', 'react'],
    href: 'https://github.com/piales00/masi',
    live: 'https://masiapp.vercel.app',
    screen: [
      { t: 'escrow::bloquear   S/ 1,200  ✓' },
      { t: 'adelanto 30%       S/   360  → Juan' },
      { t: 'aprobado           S/   840  → Juan', acc: true },
      { t: '' },
      { t: '534 tests en verde', acc: true },
      { t: '83 invocaciones on-chain · 0 errores', acc: true },
    ],
  },
  {
    id: 'elis',
    title: 'Elis',
    window: 'elis',
    kind: 'NASA Space Apps · datos satelitales',
    year: '2026',
    text: 'Un registro de incendios del Perú comparable de 2000 a 2026. Armoniza dos eras de satélites de la NASA, MODIS y VIIRS, para que los años se puedan comparar, siempre con su rango del 90 %. El error anual baja de 334 % con la suma ingenua a 3.8 %, y cada día publica una predicción sellada antes de que existan los datos que la evalúan.',
    role: 'Equipo Log N + 1',
    stack: ['Python · DuckDB', 'FastAPI', 'React · MapLibre'],
    icons: ['python', 'fastapi', 'react'],
    href: 'https://github.com/piales00/Elis',
    live: 'https://elis-peru.vercel.app',
    image: '/img/elis.jpg',
  },
  {
    id: 'twinslot',
    title: 'TwinSlot',
    window: 'twinslot',
    kind: 'ML · logística',
    year: '2026',
    text: 'Sombra digital de reslotting para centros de distribución. Recomienda en qué zona del almacén debería vivir cada SKU combinando reglas de negocio, optimización matemática y Machine Learning, y cada recomendación llega con su explicación.',
    role: 'Backend y modelo',
    stack: ['Python', 'FastAPI', 'React'],
    icons: ['python', 'fastapi', 'react'],
    href: 'https://github.com/ValentinoCafu/TwinSlot',
    image: '/img/twinslot.png',
  },
  {
    id: 'nvim',
    title: 'java-ide.nvim',
    window: 'java-ide.nvim',
    kind: 'plugin de Neovim',
    year: '2026',
    text: 'Convierte Neovim en un IDE de Java y Spring Boot: proyectos nuevos, ejecución, depuración y tests sin salir del editor. Mi repositorio con más estrellas.',
    role: 'Autor',
    stack: ['Lua', 'Neovim', 'Java'],
    icons: ['lua', 'neovim', 'openjdk'],
    href: 'https://github.com/piales00/java-ide.nvim',
    image: '/img/java-ide.png',
  },
  {
    id: 'dap',
    title: 'DAP Digital Platform',
    window: 'dap-digital-platform',
    kind: 'PWA en producción',
    year: '2026',
    text: 'Plataforma para el equipo comercial de Diesel Autopartes del Perú. Consulta artículos, stock y precios que vienen de SICODAP, administra el catálogo en PostgreSQL y prepara cotizaciones desde el celular o el escritorio.',
    role: 'Full-stack',
    stack: ['TypeScript', 'PostgreSQL', 'PWA'],
    icons: ['typescript', 'postgresql', 'pwa'],
    live: 'https://dap.awensys.com',
    image: '/img/dap.png',
  },
]

export const tree: { dir: string; items: [string, string][] }[] = [
  { dir: 'lenguajes', items: [['typescript', 'TypeScript'], ['python', 'Python'], ['rust', 'Rust'], ['openjdk', 'Java'], ['lua', 'Lua'], ['javascript', 'JavaScript']] },
  { dir: 'frontend', items: [['react', 'React'], ['nextdotjs', 'Next.js'], ['vite', 'Vite'], ['tailwindcss', 'Tailwind'], ['html5', 'HTML']] },
  { dir: 'backend', items: [['nodedotjs', 'Node.js'], ['springboot', 'Spring Boot'], ['fastapi', 'FastAPI'], ['postgresql', 'PostgreSQL'], ['docker', 'Docker']] },
  { dir: 'ia', items: [['anthropic', 'Claude / agentes'], ['openai', 'OpenAI'], ['claude', 'Multiagente'], ['stellar', 'Stellar']] },
  { dir: 'entorno', items: [['archlinux', 'Arch'], ['hyprland', 'Hyprland'], ['neovim', 'Neovim'], ['git', 'Git'], ['github', 'GitHub']] },
]

export const log = [
  ['a1f9e03', 'nov 2026', 'Junction 2026 en Espoo, Finlandia, con el equipo Eagle'],
  ['c4e7b90', '2026', 'Elis en el NASA Space Apps Challenge, con el equipo Log N + 1'],
  ['7c2d41b', '2026', 'DAP Digital Platform llega a producción'],
  ['3be880e', '2026', 'TwinSlot: reslotting explicable con ML'],
  ['e09a7d2', '2025', 'Builder en el ecosistema Stellar Perú'],
  ['51c3f6a', '—', 'Co-fundo Masi'],
  ['0000001', 'init', 'Ingeniería en la UTP, Lima'],
]

export const fetch = [
  ['usuario', 'Piero Pérez · piales00'],
  ['ubicación', 'Lima, Perú'],
  ['rol', 'Full-stack · sistemas multiagente · IA'],
  ['lenguajes', 'TypeScript, Python, Rust, Java, Lua'],
  ['wm', 'Hyprland sobre Arch'],
  ['editor', 'Neovim'],
  ['empresa', 'Co-fundador de Masi'],
]

export const EMAIL = 'pialeperez@gmail.com'
export const GH = 'piales00'
