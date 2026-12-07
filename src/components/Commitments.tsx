import { COMMITMENTS } from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

export default function Commitments() {
  return (
    <Section id="compromisos" label="Los diez compromisos" tone="mist">
      <SectionHeading
        number="05"
        eyebrow="Los diez compromisos"
        title="Diez compromisos presidenciales, escritos para poder comprobarse."
        intro="Estos son los compromisos que la presidencia de IMPULSO asume ante la comunidad."
      />
      <ol className="mt-14 grid gap-4 md:grid-cols-2">
        {COMMITMENTS.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={(i % 2) * 80} className="h-full">
              <article className="group flex h-full gap-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-sm shadow-navy/5 transition-all duration-300 hover:border-cyan hover:shadow-lg hover:shadow-navy/10">
                <span className="font-display text-4xl font-bold leading-none text-steel/30 transition-colors group-hover:text-cyan sm:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy sm:text-xl">{c.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-navy/75">{c.text}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
