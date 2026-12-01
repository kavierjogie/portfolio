'use client';

import { useState } from 'react';
import { Award, BrainCircuit, Briefcase, Code2, ExternalLink } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import { CERTIFICATIONS, type Certification } from '@/lib/data';

const GROUPS = [
  { name: 'AI & Machine Learning', icon: BrainCircuit },
  { name: 'Software & Data', icon: Code2 },
  { name: 'Professional & Business', icon: Briefcase },
] as const;

// ponytail: groups collapse past this many rows; raise it or switch to tabs if one group grows huge.
const VISIBLE_PER_GROUP = 6;

const source = (cert: Certification) =>
  cert.issuer === cert.platform ? cert.issuer : `${cert.issuer} · ${cert.platform}`;

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/70';

function GroupHeader({ icon: Icon, title, count }: { icon: typeof Award; title: string; count: number }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan">
        <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="font-display text-base font-bold text-text-primary sm:text-lg">{title}</h3>
      <span className="rounded-full border border-border-subtle bg-bg-secondary/60 px-2 py-0.5 font-mono text-[10px] text-text-secondary">
        {count}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-border-subtle to-transparent" />
    </div>
  );
}

function CertGroup({ name, icon, certs }: { name: string; icon: typeof Award; certs: Certification[] }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? certs : certs.slice(0, VISIBLE_PER_GROUP);
  const hidden = certs.length - shown.length;

  return (
    <div className="min-w-0">
      <GroupHeader icon={icon} title={name} count={certs.length} />
      <ul className="space-y-2">
        {shown.map((cert) => (
          <li key={cert.name}>
            <a
              href={cert.verification}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${cert.name}, ${source(cert)} (opens credential in new tab)`}
              className={`group flex items-center gap-3 rounded-xl border border-border-subtle/70 bg-bg-card/70 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-bg-card hover:shadow-[0_10px_24px_rgba(0,229,255,0.07)] ${focusRing}`}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-teal/30 bg-accent-teal/10 text-accent-cyan transition-colors group-hover:border-accent-cyan/40 group-hover:bg-accent-cyan/10">
                <Award size={16} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-snug text-text-primary transition-colors group-hover:text-accent-cyan">
                  {cert.name}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {source(cert)}
                  {cert.earned && <span className="text-text-secondary/70"> · {cert.earned}</span>}
                </p>
              </div>
              <ExternalLink size={14} className="shrink-0 text-text-muted transition-colors group-hover:text-accent-cyan" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {certs.length > VISIBLE_PER_GROUP && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className={`mt-3 rounded font-mono text-[11px] uppercase tracking-wider text-accent-cyan hover:underline ${focusRing}`}
        >
          {expanded ? 'Show less' : `Show ${hidden} more`}
        </button>
      )}
    </div>
  );
}

export default function CertificationsSection() {
  const groups = GROUPS.map((g) => ({
    ...g,
    certs: CERTIFICATIONS.filter((c) => c.category === g.name),
  })).filter((g) => g.certs.length > 0);

  return (
    <SectionWrapper id="certifications">
      <SectionHeading
        label="// 05. certifications"
        title="Certifications & Credentials"
        subtitle={`${CERTIFICATIONS.length} verified certifications across AI, software engineering, data analytics, and project management. Every certification links to its official credential.`}
      />

      {/* Certifications grouped by topic */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
        {groups.map((g) => (
          <CertGroup key={g.name} name={g.name} icon={g.icon} certs={g.certs} />
        ))}
      </div>
    </SectionWrapper>
  );
}
