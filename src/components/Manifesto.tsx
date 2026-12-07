import { MANIFESTO_PARAGRAPHS, MOVEMENT } from '../data/content';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

export default function Manifesto() {
  return (
    <section
      id="manifiesto"
      aria-label="Manifiesto fundacional"
      className="relative overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-steel py-20 text-white sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="grid-bg absolute inset-0" />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading dark number="08" eyebrow="Manifiesto fundacional" title="Por qué existe IMPULSO." />
            </div>
          </div>

          <blockquote className="space-y-7 lg:col-span-8">
            {MANIFESTO_PARAGRAPHS.map((p, i) => (
              <Reveal key={i} delay={60}>
                <p
                  className={`font-display leading-snug ${
                    i === 1 || i === MANIFESTO_PARAGRAPHS.length - 1
                      ? 'text-2xl font-semibold text-white sm:text-3xl'
                      : 'text-xl text-white/80 sm:text-2xl'
                  }`}
                >
                  {i === 0 && <span aria-hidden="true">«</span>}
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={60}>
              <p className="border-t border-cyan/40 pt-7 font-display text-2xl font-bold sm:text-4xl">
                <span className="tracking-[0.18em] text-cyan">{MOVEMENT.name}.</span>{' '}
                {MOVEMENT.slogan}
                <span aria-hidden="true">»</span>
              </p>
            </Reveal>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
