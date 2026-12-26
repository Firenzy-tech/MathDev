export type Route = {
  id: string
  title: string
  category: string
  description: string
  application: string
  topics: string[]
  duration: string
  icon: string
}

export const routes: Route[] = [
  { id: 'basic', title: 'Matemáticas básicas', category: 'Fundamentos', description: 'Aritmética, fracciones, potencias, raíces, proporciones y porcentajes.', application: 'Cálculos, conversiones y razonamiento cuantitativo.', topics: ['Aritmética', 'Fracciones', 'Potencias', 'Proporciones'], duration: '3–4 semanas', icon: '∑' },
  { id: 'algebra', title: 'Álgebra', category: 'Fundamentos', description: 'Expresiones algebraicas, ecuaciones, polinomios, factorización y desigualdades.', application: 'Modelar problemas y comprender expresiones matemáticas.', topics: ['Expresiones', 'Ecuaciones', 'Polinomios'], duration: '4–5 semanas', icon: 'x²' },
  { id: 'geometry', title: 'Geometría analítica y vectorial', category: 'Universidad', description: 'Puntos, rectas, planos, vectores, distancias y cónicas.', application: 'Gráficos, videojuegos, motores físicos y representación espacial.', topics: ['Vectores', 'Rectas', 'Planos'], duration: '4 semanas', icon: '△' },
  { id: 'logic', title: 'Lógica matemática', category: 'Informática', description: 'Proposiciones, conectores, tablas de verdad, equivalencias y predicados.', application: 'Condicionales, validaciones, expresiones booleanas y pruebas.', topics: ['Proposiciones', 'Conectores', 'Predicados'], duration: '3 semanas', icon: '¬' },
  { id: 'discrete', title: 'Matemáticas discretas', category: 'Informática', description: 'Conjuntos, relaciones, funciones, combinatoria, recurrencias y grafos.', application: 'Algoritmos, estructuras de datos, bases de datos y redes.', topics: ['Conjuntos', 'Relaciones', 'Combinatoria', 'Grafos'], duration: '6–8 semanas', icon: '◇' },
  { id: 'number-theory', title: 'Teoría de números', category: 'Informática', description: 'Divisibilidad, números primos, congruencias y aritmética modular.', application: 'Criptografía, hashing y seguridad informática.', topics: ['Primos', 'Divisibilidad', 'Módulo'], duration: '3 semanas', icon: 'ℤ' },
  { id: 'calculus-diff', title: 'Cálculo diferencial', category: 'Universidad', description: 'Funciones, límites, continuidad, derivadas y optimización básica.', application: 'Análisis del cambio, optimización y aprendizaje automático.', topics: ['Funciones', 'Límites', 'Derivadas'], duration: '6–8 semanas', icon: 'f′' },
  { id: 'calculus-int', title: 'Cálculo integral', category: 'Universidad', description: 'Antiderivadas, integrales definidas, técnicas y aplicaciones.', application: 'Acumulación, áreas, probabilidades y modelos continuos.', topics: ['Integrales', 'Antiderivadas', 'Áreas'], duration: '6–8 semanas', icon: '∫' },
  { id: 'linear', title: 'Álgebra lineal', category: 'Informática', description: 'Matrices, sistemas de ecuaciones, vectores y transformaciones lineales.', application: 'Inteligencia artificial, gráficos 3D y procesamiento de datos.', topics: ['Matrices', 'Vectores', 'Transformaciones'], duration: '6 semanas', icon: '▦' },
  { id: 'statistics', title: 'Probabilidad y estadística', category: 'Informática', description: 'Probabilidad, distribuciones, variables aleatorias y estadística inferencial.', application: 'Análisis de datos, experimentación y machine learning.', topics: ['Probabilidad', 'Distribuciones', 'Inferencia'], duration: '5–6 semanas', icon: 'σ' },
  { id: 'differential-equations', title: 'Ecuaciones diferenciales', category: 'Avanzado', description: 'Ecuaciones ordinarias, sistemas y modelos dinámicos.', application: 'Simulación, física computacional y sistemas dinámicos.', topics: ['EDO', 'Sistemas', 'Modelos'], duration: '5 semanas', icon: 'dy' },
  { id: 'numerical', title: 'Métodos numéricos', category: 'Ingeniería', description: 'Errores, aproximaciones, raíces, interpolación e integración numérica.', application: 'Cálculo computacional y simulaciones.', topics: ['Errores', 'Interpolación', 'Aproximación'], duration: '5 semanas', icon: '≈' },
  { id: 'operations', title: 'Investigación de operaciones', category: 'Ingeniería', description: 'Programación lineal, transporte, toma de decisiones y teoría de colas.', application: 'Optimización de procesos, recursos y sistemas.', topics: ['Programación lineal', 'Colas', 'Transporte'], duration: '5 semanas', icon: '⌘' },
  { id: 'optimization', title: 'Optimización matemática', category: 'Avanzado', description: 'Funciones objetivo, restricciones, gradientes y algoritmos de optimización.', application: 'Machine learning, rendimiento y asignación de recursos.', topics: ['Gradientes', 'Restricciones', 'Optimización'], duration: '5 semanas', icon: '↗' },
  { id: 'theory-computation', title: 'Teoría de la computación', category: 'Informática', description: 'Autómatas, lenguajes formales, computabilidad y complejidad.', application: 'Compiladores, diseño de lenguajes y análisis de algoritmos.', topics: ['Autómatas', 'Lenguajes', 'Complejidad'], duration: '6 semanas', icon: 'Σ' },
  { id: 'modeling', title: 'Modelado y simulación', category: 'Ingeniería', description: 'Sistemas discretos y continuos, simulación de eventos y modelos matemáticos.', application: 'Simulación de sistemas y análisis de escenarios.', topics: ['Modelos', 'Eventos', 'Simulación'], duration: '4 semanas', icon: '⌁' },
]