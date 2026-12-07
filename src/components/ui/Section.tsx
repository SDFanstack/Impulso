import type { ReactNode } from 'react';

type Tone = 'white' | 'mist' | 'dark';

type SectionProps = {
  id: string;
  label: string;
  tone?: Tone;
  children: ReactNode;
};

const TONES: Record<Tone, string> = {
  white: 'bg-white text-navy',
  mist: 'bg-mist text-navy',
  dark: 'bg-gradient-to-b from-navy to-navy-deep text-white',
};

/** Contenedor común de sección: fondo, espaciado y ancho máximo. */
export default function Section({ id, label, tone = 'white', children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative overflow-hidden py-20 sm:py-28 lg:py-32 ${TONES[tone]}`}
    >
      {tone === 'dark' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-3xl"
        />
      )}
      {tone === 'white' && (
        <div
          aria-hidden="true"
          className="dots-bg pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-60 [mask-image:radial-gradient(circle_at_top_right,#000,transparent_70%)]"
        />
      )}
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}
