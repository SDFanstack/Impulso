import { ABOUT_BLOCKS, PRINCIPLES } from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

export default function About() {
  return (
    <Section id="quienes-somos" label="Quiénes somos" tone="white">
      <SectionHeading
        number="01"
        eyebrow="Quiénes somos"
        title={
          <>
            No venimos a administrar lo existente. Venimos a{' '}
            <span className="text-steel underline decoration-cyan decoration-4 underline-offset-8">ampliarlo</span>.
          </>
        }
        intro="IMPULSO es un movimiento con una idea sencilla: una comunidad mejora cuando sus ideas tienen oportunidades, sus proyectos tienen continuidad y sus resultados pueden comprobarse."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {ABOUT_BLOCKS.map((block, i) => (
          <Reveal key={block.title} delay={i * 80}>
            <article className="group h-full rounded-2xl border border-navy/10 bg-white p-7 shadow-sm shadow-navy/5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan hover:shadow-xl hover:shadow-navy/10">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-cyan transition-colors group-hover:bg-cyan group-hover:text-navy">
                  <block.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold text-navy">{block.title}</h3>
              </div>
              <p className="mt-5 leading-relaxed text-navy/75">{block.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-24">
        <Reveal>
          <h3 className="font-display text-2xl font-bold text-navy sm:text-3xl">Nuestros cinco principios</h3>
        </Reveal>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 70} className="h-full">
                <div className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-steel p-6 text-white">
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -top-4 font-display text-8xl font-bold text-white/[0.06]"
                  >
                    {i + 1}
                  </span>
                  <p.icon className="h-7 w-7 text-cyan" />
                  <h4 className="mt-6 font-display text-lg font-bold uppercase tracking-[0.1em]">{p.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
