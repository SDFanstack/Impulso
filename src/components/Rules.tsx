import { useState } from 'react';
import { LuInfo, LuPlus } from 'react-icons/lu';
import { ARTICLES } from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

function Article({
  index,
  title,
  text,
  open,
  onToggle,
}: {
  index: number;
  title: string;
  text: string;
  open: boolean;
  onToggle: () => void;
}) {
  const number = index + 1;
  const buttonId = `articulo-btn-${number}`;
  const panelId = `articulo-panel-${number}`;

  return (
    <div
      className={`rounded-xl border bg-white transition-colors duration-300 ${
        open ? 'border-cyan shadow-lg shadow-navy/10' : 'border-navy/10 hover:border-steel/40'
      }`}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-steel">
              Artículo {number}
            </span>
            <span className="mt-0.5 block font-display text-lg font-bold uppercase tracking-[0.06em] text-navy sm:text-xl">
              {title}
            </span>
          </span>
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
              open ? 'rotate-45 bg-cyan text-navy' : 'bg-navy text-cyan'
            }`}
          >
            <LuPlus className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-400 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-6 text-lg leading-relaxed text-navy/80 sm:px-6">{text}</p>
        </div>
      </div>
    </div>
  );
}

export default function Rules() {
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const allOpen = openSet.size === ARTICLES.length;

  return (
    <Section id="normativa" label="Nuestra normativa" tone="white">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              number="06"
              eyebrow="Nuestra normativa"
              title="Un código institucional inicial para actuar con orden."
              intro="Ocho artículos que fijan cómo se espera que funcione IMPULSO por dentro."
            />
            <Reveal delay={200}>
              <aside className="mt-8 flex gap-4 rounded-xl border border-steel/20 bg-mist p-5">
                <LuInfo className="mt-0.5 h-5 w-5 shrink-0 text-steel" />
                <p className="text-sm leading-relaxed text-navy/80">
                  Esta normativa regula únicamente el funcionamiento interno de IMPULSO. No tiene autoridad para
                  modificar las normas oficiales del servidor.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenSet(allOpen ? new Set() : new Set(ARTICLES.map((_, i) => i)))}
                className="text-sm font-semibold text-steel underline decoration-cyan decoration-2 underline-offset-4 transition-colors hover:text-navy"
              >
                {allOpen ? 'Contraer todos' : 'Expandir todos'}
              </button>
            </div>
          </Reveal>
          <div className="space-y-3">
            {ARTICLES.map((article, i) => (
              <Reveal key={article.title} delay={i * 40}>
                <Article
                  index={i}
                  title={article.title}
                  text={article.text}
                  open={openSet.has(i)}
                  onToggle={() => toggle(i)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
