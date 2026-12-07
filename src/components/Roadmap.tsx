import { LuInfo } from 'react-icons/lu';
import { ROADMAP } from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

export default function Roadmap() {
  return (
    <Section id="plan-30-dias" label="Plan de los primeros 30 días" tone="mist">
      <SectionHeading
        number="07"
        eyebrow="Plan de los primeros 30 días"
        title="Cuatro semanas para pasar de las palabras a los primeros resultados."
      />

      <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
        {/* Línea de tiempo */}
        <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-px bg-steel/30 lg:hidden" />
        <span
          aria-hidden="true"
          className="absolute left-[22px] right-0 top-[22px] hidden h-px bg-gradient-to-r from-steel/50 to-transparent lg:block"
        />

        {ROADMAP.map((step, i) => (
          <li key={step.week} className="relative">
            <Reveal delay={i * 120}>
              <div className="flex gap-5 lg:flex-col lg:gap-6">
                <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-cyan ring-4 ring-mist">
                  <step.icon className="h-5 w-5" />
                </span>
                <div className="flex-1 rounded-2xl border border-navy/10 bg-white p-6 shadow-sm shadow-navy/5">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-steel">{step.week}</p>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.06em] text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-navy/75">{step.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal delay={200}>
        <p className="mt-12 flex max-w-3xl items-start gap-3 text-sm leading-relaxed text-navy/70">
          <LuInfo className="mt-0.5 h-4 w-4 shrink-0 text-steel" />
          Se trata de una hoja de ruta propuesta. Su ejecución dependerá de la duración del mandato y de las
          posibilidades del servidor.
        </p>
      </Reveal>
    </Section>
  );
}
