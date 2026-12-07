import { useId } from 'react';
import { LuArrowRight, LuChevronsDown } from 'react-icons/lu';
import { COMMITMENTS, MOVEMENT, PROJECTS, ARTICLES } from '../data/content';
import Logo from './ui/Logo';

function HeroGraphic() {
  // Ids únicos: el gráfico se renderiza dos veces (móvil y escritorio) y los degradados no pueden compartir id.
  const uid = useId().replace(/:/g, '');
  const chevronId = `hero-chevron-${uid}`;
  const glowId = `hero-glow-${uid}`;
  const nodes = [
    { x: 118, y: 150 },
    { x: 410, y: 118 },
    { x: 468, y: 300 },
    { x: 380, y: 450 },
    { x: 150, y: 430 },
    { x: 62, y: 292 },
  ];
  return (
    <svg viewBox="0 0 520 540" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={chevronId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#24496C" />
          <stop offset="1" stopColor="#52D6D0" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#52D6D0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#52D6D0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="270" r="230" fill={`url(#${glowId})`} />

      {/* Anillos */}
      {[90, 150, 210].map((r, i) => (
        <circle key={r} cx="260" cy="270" r={r} stroke="#52D6D0" strokeOpacity={0.28 - i * 0.07} />
      ))}
      <g className="origin-center animate-spin-slow" style={{ transformOrigin: '260px 270px' }}>
        <circle cx="260" cy="270" r="250" stroke="#52D6D0" strokeOpacity="0.35" strokeDasharray="3 14" strokeLinecap="round" />
      </g>

      {/* Red de nodos */}
      <g stroke="#52D6D0" strokeOpacity="0.25">
        {nodes.map((n, i) => (
          <line key={`c-${i}`} x1={n.x} y1={n.y} x2="260" y2="270" />
        ))}
        {nodes.map((n, i) => {
          const next = nodes[(i + 1) % nodes.length];
          return <line key={`r-${i}`} x1={n.x} y1={n.y} x2={next.x} y2={next.y} strokeOpacity="0.14" />;
        })}
      </g>
      {nodes.map((n, i) => (
        <g key={i} className="animate-pulse-soft" style={{ animationDelay: `${i * 0.6}s` }}>
          <circle cx={n.x} cy={n.y} r="9" fill="#142B49" stroke="#52D6D0" strokeWidth="1.5" />
          <circle cx={n.x} cy={n.y} r="3" fill="#52D6D0" />
        </g>
      ))}

      {/* Símbolo ascendente */}
      <g className="animate-float" strokeLinecap="square" strokeWidth="16" stroke={`url(#${chevronId})`}>
        <path d="M170 350L260 260l90 90" opacity="0.35" />
        <path d="M170 292L260 202l90 90" opacity="0.65" />
        <path d="M170 234L260 144l90 90" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const facts = [
    { label: 'Ideología', value: MOVEMENT.ideology },
    { label: 'Modelo de gobierno', value: MOVEMENT.model },
    { label: 'Líder del movimiento', value: MOVEMENT.leader },
    {
      label: 'Propuesta',
      value: `${PROJECTS.length} proyectos · ${COMMITMENTS.length} compromisos · ${ARTICLES.length} artículos`,
    },
  ];

  return (
    <section
      id="inicio"
      aria-label="Portada"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-steel text-white"
    >
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-cyan/10 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-deep/60 to-transparent" />

      {/* Gráfico: de fondo en móvil, columna propia en escritorio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 -z-10 h-[26rem] w-[26rem] opacity-25 sm:h-[34rem] sm:w-[34rem] lg:hidden"
      >
        <HeroGraphic />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-12 pt-28 sm:px-8 lg:pt-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Logo size="xl" className="mb-8 sm:mb-10" />

            <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-cyan sm:text-[0.8rem]">
              {MOVEMENT.fullName}
            </p>

            <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              El futuro no se espera.{' '}
              <span className="bg-gradient-to-r from-cyan to-white bg-clip-text text-transparent">Se construye.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Un movimiento comprometido con la innovación, el desarrollo y la construcción de nuevas posibilidades para
              nuestra comunidad.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#quienes-somos"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-cyan px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-navy transition-all hover:bg-white hover:shadow-[0_0_32px_rgba(82,214,208,0.35)]"
              >
                Conoce nuestro proyecto
                <LuArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#programa"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-cyan hover:text-cyan"
              >
                Nuestro programa
              </a>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="mx-auto aspect-[520/540] w-full max-w-md">
              <HeroGraphic />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8">
        <dl className="grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cyan">{fact.label}</dt>
              <dd className="mt-1.5 font-display text-lg font-medium text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <a
          href="#quienes-somos"
          aria-label="Bajar a la siguiente sección"
          className="mx-auto mt-8 hidden w-fit text-white/50 transition-colors hover:text-cyan sm:block"
        >
          <LuChevronsDown className="h-6 w-6 animate-pulse-soft" />
        </a>
      </div>
    </section>
  );
}
