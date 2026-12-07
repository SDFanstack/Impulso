import { useEffect, useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import { NAV_ITEMS } from '../data/content';
import Logo from './ui/Logo';

type NavbarProps = { activeId: string };

export default function Navbar({ activeId }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll del fondo y permite cerrar con Escape cuando el menú móvil está abierto.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Si se agranda la ventana, el menú móvil deja de tener sentido.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? 'border-b border-white/10 bg-navy-deep/90 shadow-lg shadow-black/10 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20"
        >
          <a href="#inicio" onClick={close} aria-label="IMPULSO, ir al inicio">
            <Logo size="sm" />
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block px-3 py-2 text-[0.8rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                      isActive ? 'text-cyan' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-cyan transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 text-white transition-colors hover:border-cyan hover:text-cyan xl:hidden"
          >
            {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`fixed inset-0 z-40 overflow-y-auto bg-navy-deep px-5 pb-10 pt-24 transition-all duration-300 xl:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'
        }`}
      >
        <ul className="mx-auto max-w-md divide-y divide-white/10">
          {NAV_ITEMS.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-baseline gap-4 py-4 font-display text-2xl font-semibold transition-colors ${
                    isActive ? 'text-cyan' : 'text-white hover:text-cyan'
                  }`}
                >
                  <span className="w-6 text-sm font-medium text-cyan/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
