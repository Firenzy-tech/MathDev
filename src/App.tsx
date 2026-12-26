import { useMemo, useState } from 'react'
import { ArrowRight, BookOpen, BrainCircuit, CheckCircle2, ChevronDown, Code2, Compass, GraduationCap, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { routes } from './data/routes'

const filters = ['Todas', 'Fundamentos', 'Informática', 'Universidad', 'Ingeniería', 'Avanzado']

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [activeFilter, setActiveFilter] = useState('Todas')
  const [query, setQuery] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const filteredRoutes = useMemo(() => routes.filter(route => {
    const matchesFilter = activeFilter === 'Todas' || route.category === activeFilter
    const haystack = `${route.title} ${route.description} ${route.application} ${route.topics.join(' ')}`.toLowerCase()
    return matchesFilter && haystack.includes(query.toLowerCase())
  }), [activeFilter, query])

  const scrollToRoutes = () => document.getElementById('rutas')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={`app ${theme}`}>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="MathCode, inicio">
          <span className="brand-mark"><Code2 size={21} /></span>
          <span>math<span className="brand-accent">code</span></span>
        </a>
        <nav className={`nav-links ${mobileMenu ? 'nav-open' : ''}`}>
          <a href="#rutas" onClick={() => setMobileMenu(false)}>Rutas de aprendizaje</a>
          <a href="#metodo" onClick={() => setMobileMenu(false)}>Metodología</a>
          <a href="#universidades" onClick={() => setMobileMenu(false)}>Universidades</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Cambiar tema">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="header-cta" href="#rutas">Explorar rutas <ArrowRight size={16} /></a>
          <button className="icon-button menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Abrir menú">{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> MATEMÁTICAS PARA PROGRAMADORES</div>
            <h1>Las matemáticas<br />detrás del <span>código.</span></h1>
            <p className="hero-description">Aprende desde los fundamentos hasta los conceptos avanzados. Comprende para qué sirven y descubre cómo se conectan con el desarrollo de software.</p>
            <div className="hero-buttons">
              <button className="primary-button" onClick={scrollToRoutes}>Explorar rutas <ArrowRight size={17} /></button>
              <a className="secondary-button" href="#metodo"><BookOpen size={17} /> Cómo funciona</a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars"><span>∑</span><span>π</span><span>λ</span></div>
              <p><strong>Aprende con propósito.</strong><br />Conecta teoría, lógica y programación.</p>
            </div>
          </div>
          <div className="hero-visual" aria-label="Ilustración de fórmulas y código">
            <div className="visual-glow" />
            <div className="math-card card-back"><span className="formula-label">LÓGICA</span><div className="formula">p → q</div><span className="formula-note">Si p, entonces q</span></div>
            <div className="math-card card-main"><span className="formula-label">ÁLGEBRA LINEAL</span><div className="matrix"><span>1</span><span>0</span><span>2</span><span>3</span><span>1</span><span>4</span><span>0</span><span>2</span><span>1</span></div><span className="formula-note">Matrices · Vectores · Transformaciones</span></div>
            <div className="math-card card-code"><span className="formula-label">EN CÓDIGO</span><code><i>if</i> (p &amp;&amp; q) {'{'}<br />&nbsp;&nbsp;execute();<br />{'}'}</code></div>
            <div className="floating-symbol symbol-one">∫</div><div className="floating-symbol symbol-two">π</div><div className="floating-symbol symbol-three">∑</div>
            <div className="visual-caption"><span className="caption-line" /> De la teoría a la práctica</div>
          </div>
        </section>

        <section className="stats-strip">
          <div><strong>16</strong><span>Rutas de conocimiento</span></div>
          <div><strong>04</strong><span>Áreas de aplicación</span></div>
          <div><strong>∞</strong><span>Formas de aprender</span></div>
          <div className="stats-note"><span className="status-dot" /> Contenido organizado por niveles</div>
        </section>

        <section className="section routes-section" id="rutas">
          <div className="section-heading">
            <div><div className="eyebrow">TU CAMINO DE APRENDIZAJE</div><h2>Explora las rutas <span>matemáticas.</span></h2><p>Encuentra el conocimiento que necesitas, desde cero o profundizando en un área específica.</p></div>
            <div className="route-count"><strong>{filteredRoutes.length.toString().padStart(2, '0')}</strong><span>rutas disponibles</span></div>
          </div>
          <div className="catalog-tools">
            <label className="search-box"><Search size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar una ruta, tema o aplicación..." /><kbd>⌘ K</kbd></label>
            <div className="filter-list">{filters.map(filter => <button key={filter} onClick={() => setActiveFilter(filter)} className={`filter-chip ${activeFilter === filter ? 'selected' : ''}`}>{filter}</button>)}</div>
          </div>
          <div className="route-grid">
            {filteredRoutes.map((route, index) => <article className="route-card" key={route.id}>
              <div className="card-top"><span className="route-icon">{route.icon}</span><span className="route-number">{String(index + 1).padStart(2, '0')}</span></div>
              <span className="category-label">{route.category}</span>
              <h3>{route.title}</h3>
              <p className="route-description">{route.description}</p>
              <div className="application"><span>APLICACIÓN EN SOFTWARE</span><p>{route.application}</p></div>
              <div className="card-footer"><span><BookOpen size={14} /> {route.topics.length} bloques temáticos</span><span>{route.duration}</span></div>
              <button className="card-link" onClick={() => alert(`La ruta "${route.title}" está en el catálogo inicial. El siguiente paso será desarrollar sus módulos y lecciones.`)}>Explorar ruta <ArrowRight size={16} /></button>
            </article>)}
          </div>
          {filteredRoutes.length === 0 && <div className="empty-state"><Search size={28} /><h3>No encontramos esa ruta</h3><p>Prueba con otro término o cambia el filtro.</p><button onClick={() => { setQuery(''); setActiveFilter('Todas') }}>Limpiar búsqueda</button></div>}
        </section>

        <section className="method-section" id="metodo">
          <div className="method-intro"><div className="eyebrow">APRENDER CON SENTIDO</div><h2>No memorices fórmulas.<br /><span>Comprende las ideas.</span></h2><p>Una ruta de aprendizaje debe ayudarte a entender el concepto, practicarlo y reconocer cuándo utilizarlo al construir software.</p></div>
          <div className="method-steps">
            <div className="method-step"><span className="step-icon"><BrainCircuit /></span><div><span className="step-kicker">01 — COMPRENDER</span><h3>Entiende el concepto</h3><p>Explicaciones progresivas, lenguaje sencillo y ejemplos visuales.</p></div></div>
            <div className="method-step"><span className="step-icon"><GraduationCap /></span><div><span className="step-kicker">02 — PRACTICAR</span><h3>Resuelve problemas</h3><p>Ejercicios guiados que aumentan su dificultad gradualmente.</p></div></div>
            <div className="method-step"><span className="step-icon"><Code2 /></span><div><span className="step-kicker">03 — APLICAR</span><h3>Llévalo al código</h3><p>Casos prácticos conectados con algoritmos y desarrollo de software.</p></div></div>
          </div>
        </section>

        <section className="university-section" id="universidades">
          <div className="university-icon"><GraduationCap size={28} /></div>
          <div className="university-copy"><div className="eyebrow">REFERENTE ACADÉMICO INICIAL</div><h2>Conectado con tu formación universitaria.</h2><p>Tomaremos el ITM de Medellín como primer referente para organizar las rutas según las asignaturas, competencias y prerrequisitos de ingeniería de sistemas y desarrollo de software.</p></div>
          <div className="university-tag"><span className="status-dot" /> Primera institución</div>
        </section>

        <section className="closing-cta"><div className="cta-orbit">∑</div><div><div className="eyebrow">EL CONOCIMIENTO SE CONSTRUYE</div><h2>Tu siguiente línea de código<br />empieza con una idea.</h2><p>Explora, comprende y fortalece tus fundamentos matemáticos.</p></div><button className="primary-button" onClick={scrollToRoutes}>Encuentra tu ruta <ArrowRight size={17} /></button></section>
      </main>
      <footer><a className="brand" href="#inicio"><span className="brand-mark"><Code2 size={18} /></span><span>math<span className="brand-accent">code</span></span></a><span>Matemáticas que conectan con el software.</span><span>© 2026 MathCode · Proyecto educativo</span></footer>
    </div>
  )
}