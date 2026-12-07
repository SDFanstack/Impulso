import { LuCircleCheck, LuScale } from 'react-icons/lu';
import {
  PRESIDENTIAL_POWERS,
  PRESIDENTIAL_PRINCIPLE,
  PRESIDENTIAL_RESPONSIBILITIES,
} from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

export default function Presidency() {
  return (
    <Section id="presidencia" label="La Presidencia" tone="dark">
      <SectionHeading
        dark
        number="03"
        eyebrow="La Presidencia"
        title="Una presidencia con facultades claras y responsabilidades explícitas."
        intro="El modelo presidencial de IMPULSO concentra la dirección del movimiento en una figura que tiene capacidad para actuar y, al mismo tiempo, la obligación de dar cuentas."
      />

      <Reveal className="mt-14">
        <blockquote className="relative overflow-hidden rounded-2xl border border-cyan/30 bg-white/[0.04] p-8 sm:p-12">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-cyan" />
          <p className="font-display text-2xl font-bold leading-snug sm:text-4xl lg:text-5xl">
            «{PRESIDENTIAL_PRINCIPLE}»
          </p>
          <footer className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
            Principio presidencial
          </footer>
        </blockquote>
      </Reveal>

      <div className="mt-20">
        <Reveal>
          <h3 className="font-display text-2xl font-bold sm:text-3xl">Las cinco facultades</h3>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PRESIDENTIAL_POWERS.map((power, i) => (
            <li key={power.title}>
              <Reveal delay={i * 70} className="h-full">
                <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/60 hover:bg-white/[0.07]">
                  <power.icon className="h-7 w-7 text-cyan" />
                  <h4 className="mt-5 font-display text-lg font-bold uppercase tracking-[0.1em]">{power.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{power.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Responsabilidades presidenciales</h3>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {PRESIDENTIAL_RESPONSIBILITIES.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <LuCircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
                    <span className="leading-snug text-white/90">{item}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="lg:col-span-5" delay={120}>
          <aside className="h-full rounded-2xl bg-gradient-to-br from-steel to-navy p-8 ring-1 ring-white/10">
            <LuScale className="h-8 w-8 text-cyan" />
            <h3 className="mt-5 font-display text-xl font-bold">Límites de la presidencia</h3>
            <p className="mt-3 leading-relaxed text-white/80">
              La presidencia debe respetar las competencias de los administradores y las normas del servidor. Su
              autoridad se ejerce siempre dentro de ese marco.
            </p>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}
