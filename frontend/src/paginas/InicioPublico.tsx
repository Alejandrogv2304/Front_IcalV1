import { Link } from 'react-router-dom'
import { TarjetaPregunta } from './componentes/TarjetaPregunta'

const caracteristicas = [
  {
    titulo: 'Desafíate a ti mismo',
    texto: 'Practica con simulacros personalizados y configurados por ti.',
  },
  {
    titulo: 'Evalúa tu progreso',
    texto: 'Sigue tu evolución con el tiempo en cada materia.',
  },
  {
    titulo: 'Practica de verdad',
    texto: 'Preguntas de exámenes pasados reales y simulacros que se ajustan a la realidad.',
  },
]

// Cada oferta se marca como una opción de examen (A–D): eco del simulacro.
const queOfrecemos = [
  {
    letra: 'A',
    titulo: 'Simulacros a tu medida',
    texto: 'Arma exámenes por materia, dificultad y número de preguntas. Tú decides cómo practicar.',
  },
  {
    letra: 'B',
    titulo: 'Seguimiento de resultados',
    texto: 'Mira tu desempeño prueba tras prueba e identifica en qué temas debes reforzar.',
  },
  {
    letra: 'C',
    titulo: 'Banco de preguntas reales',
    texto: 'Practica con preguntas de exámenes pasados, fieles al examen que vas a presentar.',
  },
  {
    letra: 'D',
    titulo: 'Condiciones reales',
    texto: 'Entrena con tiempo y formato de examen para llegar con confianza el día que cuenta.',
  },
]

export function InicioPublico() {
  return (
    <>
      {/* Hero: titular a la izquierda, simulacro en vivo a la derecha. */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <span className="entrada mb-5 inline-flex items-center gap-2 border-2 border-tinta bg-acento px-3.5 py-1.5 text-sm font-bold text-tinta dark:border-borde-osc">
            <span className="h-2 w-2 bg-marca" />
            Preparación ICFES · Saber 11
          </span>
          <h1 className="entrada font-display text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl" style={{ animationDelay: '80ms' }}>
            Estudia a tú ritmo, y{' '}
            <mark className="box-decoration-clone bg-gradient-to-t from-acento from-[55%] to-transparent to-[55%] px-1 text-tinta">
              consigue tus objetivos
            </mark>
          </h1>
          <p className="entrada mt-6 max-w-xl text-lg text-tinta-2 dark:text-tinta-2-osc" style={{ animationDelay: '160ms' }}>
            Todos los simulacros que necesitas para mejorar, las veces que quieras. Eres tú contra el examen y aquí te puedes preparar.
          </p>
          <div className="entrada mt-8 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
            <Link
              to="/registro"
              className="border-2 border-tinta bg-marca px-5 py-3 font-bold text-white shadow-[4px_4px_0_0_var(--color-tinta)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 dark:border-borde-osc dark:shadow-[4px_4px_0_0_var(--color-acento)]"
            >
              Crear cuenta gratis
            </Link>
            <Link
              to="/login"
              className="border-2 border-tinta bg-superficie px-5 py-3 font-bold text-tinta transition-colors hover:bg-lienzo dark:border-borde-osc dark:bg-superficie-osc dark:text-tinta-osc dark:hover:text-black"
            >
              Ya tengo cuenta
            </Link>
          </div>
        </div>

        <div className="entrada flex justify-center lg:justify-end" style={{ animationDelay: '320ms' }}>
          <TarjetaPregunta />
        </div>
      </section>

      {/* Bloques tipo sticker (sin bordes redondeados). */}
      <section className="mx-auto grid max-w-5xl gap-6 px-4 pb-20 sm:grid-cols-3">
        {caracteristicas.map((c) => (
          <article
            key={c.titulo}
            className="pestana border-2 border-tinta bg-superficie p-6 shadow-[6px_6px_0_0_var(--color-marca)] dark:border-borde-osc dark:bg-superficie-osc dark:shadow-[6px_6px_0_0_var(--color-acento)]"
          >
            <span className="mb-4 block h-1.5 w-10 bg-acento" />
            <h3 className="mb-2 text-lg font-bold">{c.titulo}</h3>
            <p className="text-tinta-2 dark:text-tinta-2-osc">{c.texto}</p>
          </article>
        ))}
      </section>

      {/* ¿Qué ofrecemos? — ofertas marcadas como opciones de examen. */}
      <section className="mx-auto max-w-5xl px-4 pb-24">
        <div className="mb-10 flex items-start gap-4">
          {/* Mini bandera de Colombia: guiño al ICFES. */}
          <span aria-hidden className="mt-1.5 flex h-10 w-7 shrink-0 flex-col border-2 border-tinta dark:border-borde-osc">
            <span className="h-1/2 bg-acento" />
            <span className="h-1/4 bg-[#003893]" />
            <span className="h-1/4 bg-[#ce1126]" />
          </span>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              ¿Qué ofrecemos?
            </h2>
            <p className="mt-3 text-tinta-2 dark:text-tinta-2-osc">
              Herramientas pensadas para que tu preparación sea constante, medible y realista.
            </p>
          </div>
        </div>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {queOfrecemos.map((o) => (
            <article key={o.letra} className="flex gap-4">
              <span
                aria-hidden
                className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-tinta font-display text-lg font-bold text-marca dark:border-borde-osc dark:text-acento"
              >
                {o.letra}
              </span>
              <div>
                <h3 className="mb-1.5 text-lg font-bold">{o.titulo}</h3>
                <p className="text-tinta-2 dark:text-tinta-2-osc">{o.texto}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t-2 border-tinta bg-superficie dark:border-borde-osc dark:bg-superficie-osc">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-tinta-2 sm:flex-row dark:text-tinta-2-osc">
          <span className="font-display text-lg font-extrabold text-tinta dark:text-tinta-osc">Argus</span>
          <p>
            Creado por{' '}
            <span className="font-semibold text-tinta dark:text-tinta-osc">Alejandro Gómez</span> ·
            © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  )
}
