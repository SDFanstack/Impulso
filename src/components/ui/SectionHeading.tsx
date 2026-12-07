import type { ReactNode } from 'react';
import Reveal from './Reveal';

type SectionHeadingProps = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
};

export default function SectionHeading({ number, eyebrow, title, intro, dark = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p
          className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
            dark ? 'text-cyan' : 'text-steel'
          }`}
        >
          <span className="h-px w-10 bg-cyan" aria-hidden="true" />
          {number} · {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={`mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={160}>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-navy/75'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
