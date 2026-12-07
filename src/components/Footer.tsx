import { MOVEMENT, NAV_ITEMS } from '../data/content';
import Logo from './ui/Logo';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#inicio" aria-label="IMPULSO, volver al inicio" className="inline-block">
              <Logo size="md" />
            </a>
            <p className="mt-6 font-display text-xl font-semibold uppercase leading-snug tracking-wide text-cyan">
              {MOVEMENT.slogan}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{MOVEMENT.fullName}</p>
            <p className="mt-3 text-sm text-white/60">
              Líder del movimiento: <span className="font-semibold text-white/90">{MOVEMENT.leader}</span>
            </p>
          </div>

          <nav aria-label="Secciones" className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">Secciones</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-white/80 transition-colors hover:text-cyan">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-relaxed">
            IMPULSO es un movimiento político ficticio creado para las elecciones comunitarias del servidor de{' '}
            {MOVEMENT.channel}. No representa a ninguna organización política real.
          </p>
          <p className="shrink-0">© {MOVEMENT.year} IMPULSO</p>
        </div>
      </div>
    </footer>
  );
}
