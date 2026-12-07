import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import { PROJECTS, type Project } from '../data/content';
import Reveal from './ui/Reveal';
import Section from './ui/Section';
import SectionHeading from './ui/SectionHeading';

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = `proyecto-${project.number}`;

  const details = [
    { label: 'Objetivo', value: project.objective },
    { label: 'Funcionamiento', value: project.operation },
    { label: 'Resultado esperado', value: project.result },
  ];

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        open
          ? 'border-cyan shadow-xl shadow-navy/10'
          : 'border-navy/10 shadow-sm shadow-navy/5 hover:-translate-y-1 hover:border-cyan/70 hover:shadow-lg hover:shadow-navy/10'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="block w-full p-6 text-left sm:p-7"
      >
        <span className="flex items-start justify-between">
          <span className="font-display text-5xl font-bold leading-none text-steel/25">{project.number}</span>
          <span
            className={`grid h-12 w-12 place-items-center rounded-xl transition-colors ${
              open ? 'bg-cyan text-navy' : 'bg-navy text-cyan'
            }`}
          >
            <project.icon className="h-6 w-6" />
          </span>
        </span>
        <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.2em] text-steel">
          Proyecto {project.number}
        </span>
        <h3 className="mt-1 font-display text-2xl font-bold text-navy">{project.name}</h3>
        <span className="mt-3 block leading-relaxed text-navy/75">{project.description}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-steel">
          {open ? 'Ocultar detalle' : 'Ver detalle'}
          <LuChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`Detalle del proyecto ${project.name}`}
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <dl className="space-y-4 border-t border-navy/10 bg-mist/60 p-6 sm:p-7">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-steel">{d.label}</dt>
                <dd className="mt-1 leading-relaxed text-navy">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

export default function Program() {
  return (
    <Section id="programa" label="Programa electoral" tone="white">
      <SectionHeading
        number="04"
        eyebrow="Programa electoral"
        title="Seis proyectos para construir nuevas posibilidades."
        intro="Cada proyecto tiene un objetivo, una forma de funcionar y un resultado esperado. Pulsa en cualquiera de ellos para ver su detalle."
      />
      <ul className="mt-14 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <li key={project.number}>
            <Reveal delay={(i % 3) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
