'use client';

import { Cpu, Download, Github, Linkedin, Mail } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import { CERTIFICATIONS, EDUCATION, PERSONAL, PROJECTS, SKILLS, TIMELINE } from '@/lib/data';

// Everything is derived from lib/data so the snapshot never drifts from the full sections.
const current = TIMELINE.flatMap((p) => p.experiences).find((e) => e.status === 'Current');
const stack = Array.from(new Set(SKILLS.map((s) => s.name))).slice(0, 6);
const [featured, ...otherProjects] = PROJECTS;
const issuers = Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer)));

const ROWS: { key: string; value: string; detail?: string; href: string }[] = [
  { key: 'role', value: PERSONAL.role, detail: 'Open to junior developer roles', href: '#about' },
  ...(current
    ? [{ key: 'now', value: `${current.title} @ ${current.organization}`, detail: current.location, href: '#timeline' }]
    : []),
  { key: 'degree', value: PERSONAL.degree, detail: `${PERSONAL.university} · ${EDUCATION[0].period}`, href: '#timeline' },
  { key: 'stack', value: stack.join(' · '), detail: 'Full skills breakdown', href: '#skills' },
  {
    key: 'featured',
    value: featured.title,
    detail: `${featured.category} · +${otherProjects.length} more projects`,
    href: `#project-${featured.id}`,
  },
  {
    key: 'certs',
    value: `${CERTIFICATIONS.length} certifications`,
    detail: issuers.join(', '),
    href: '#certifications',
  },
];

const CONTACTS = [
  { label: 'Email', href: `mailto:${PERSONAL.email}`, icon: Mail },
  { label: 'GitHub', href: PERSONAL.github, icon: Github, external: true },
  { label: 'LinkedIn', href: PERSONAL.linkedin, icon: Linkedin, external: true },
];

export default function SnapshotSection() {
  return (
    <SectionWrapper id="snapshot" className="max-w-4xl">
      <div className="rounded-2xl glass-card border border-border-subtle overflow-hidden shadow-card-hover">
        {/* Window chrome — keeps the terminal identity without asking anyone to type */}
        <div className="bg-bg-elevated px-4 py-3 flex items-center justify-between border-b border-border-subtle select-none" aria-hidden="true">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="font-mono text-text-muted text-[10px] tracking-wider uppercase font-semibold flex items-center gap-1.5">
            <Cpu size={12} className="text-accent-teal" /> kavier.profile
          </span>
          <div className="w-14" />
        </div>

        <div className="p-4 sm:p-6">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-text-primary mb-1">At a glance</h2>
          <p className="text-sm text-text-secondary mb-5">The short version. Each line jumps to the full details.</p>

          <dl className="divide-y divide-border-subtle/70">
            {ROWS.map((row) => (
              <div key={row.key} className="sm:grid sm:grid-cols-[7rem_1fr]">
                <dt className="pt-3 sm:py-3 font-mono text-xs text-accent-cyan">
                  {row.key} <span aria-hidden="true" className="text-accent-cyan/60">→</span>
                </dt>
                <dd>
                  <a
                    href={row.href}
                    className="group block -mx-2 px-2 pb-3 pt-1 sm:py-3 rounded-lg hover:bg-bg-elevated/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 transition-colors"
                  >
                    <span className="block text-sm sm:text-base font-medium text-text-primary group-hover:text-accent-cyan transition-colors">
                      {row.value}
                    </span>
                    {row.detail && <span className="block text-xs text-text-secondary mt-0.5">{row.detail}</span>}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 pt-5 border-t border-border-subtle grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {CONTACTS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-border-subtle bg-bg-elevated/40 text-sm text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 transition-colors"
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </a>
            ))}
            <a
              href={PERSONAL.cvUrl}
              download
              className="flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg border border-accent-cyan/40 text-sm font-medium text-accent-cyan hover:bg-accent-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70 transition-colors sm:ml-auto"
            >
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
