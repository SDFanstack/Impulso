import { LuCheck } from 'react-icons/lu';
import { GOVERNMENT_AREAS } from '../data/content';
import { LogoMark } from './ui/Logo';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

export default function Government() {
  return (
    <Section id="gobierno" label="Nuestro modelo de gobierno" tone="mist">
      <SectionHeading
        number="02"
        eyebrow="Nuestro modelo de gobierno"
        title="Un gobierno integral, con cuatro áreas y una sola dirección."
        intro="El modelo de IMPULSO reúne en una misma estructura lo que una comunidad necesita para avanzar: innovar, planificar, escuchar y gestionar. Las cuatro áreas trabajan coordinadas bajo la Presidencia."
      />

      {/* Estructura jerárquica */}
      <div className="mt-16">
        <Reveal>
          <div className="mx-auto flex w-fit items-center gap-4 rounded-2xl bg-navy px-8 py-5 text-white shadow-xl shadow-navy/20">
            <LogoMark className="h-9 w-9" />
            <div>
              <p className="font-display text-xl font-bold uppercase tracking-[0.2em]">Presidencia</p>
              <p className="text-xs uppercase tracking-[0.16em] text-cyan">Gobierno integral</p>
            </div>
          </div>
        </Reveal>

        {/* Conector (escritorio) */}
        <svg
          className="mx-auto hidden h-12 w-full lg:block"
          viewBox="0 0 100 12"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          {['M50 0V6', 'M12.5 6H87.5', 'M12.5 6V12', 'M37.5 6V12', 'M62.5 6V12', 'M87.5 6V12'].map((d) => (
            <path key={d} d={d} stroke="#24496C" strokeOpacity="0.45" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {/* Conector (móvil) */}
        <div className="mx-auto h-8 w-px bg-steel/40 lg:hidden" aria-hidden="true" />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GOVERNMENT_AREAS.map((area, i) => (
            <li key={area.title}>
              <Reveal delay={i * 90} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-sm shadow-navy/5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:shadow-xl hover:shadow-navy/10">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-cyan transition-colors group-hover:bg-cyan group-hover:text-navy">
                    <area.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-[0.08em] text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/75">{area.description}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-navy/10 pt-5">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-navy">
                        <LuCheck className="mt-0.5 h-4 w-4 shrink-0 text-steel" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
