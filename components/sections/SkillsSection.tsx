'use client';

import { motion } from 'framer-motion';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import { SECONDARY_SKILLS, SKILLS } from '@/lib/data';
import { staggerContainer, fadeUp } from '@/lib/utils';

/* Group skills by category */
const grouped = SKILLS.reduce<Record<string, typeof SKILLS>>((acc, skill) => {
  acc[skill.category] = acc[skill.category] ?? [];
  acc[skill.category].push(skill);
  return acc;
}, {});

function SkillChip({ name, icon }: { name: string; icon: string }) {
  return (
    <span className="inline-flex items-center gap-2 py-1.5 px-3 rounded-lg bg-bg-elevated/40 hover:bg-bg-elevated border border-border-subtle transition">
      <span aria-hidden="true">{icon}</span>
      <span className="text-sm font-medium text-text-primary">{name}</span>
    </span>
  );
}

/* Tech badge for category header */
function CategoryBadge({ label }: { label: string }) {
  return (
    <span className="inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-widest uppercase text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full mb-4">
      {label}
    </span>
  );
}

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        label="// 02. skills"
        title="What I Work With"
        subtitle="Technologies and tools I use to bring ideas to life."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6"
      >
        {Object.entries(grouped).map(([category, skills]) => (
          <motion.div
            key={category}
            variants={fadeUp}
            whileHover={{ borderColor: 'rgba(0,229,255,0.2)' }}
            className="glass-card rounded-2xl p-4 sm:p-6 border border-border-subtle transition-all duration-300"
          >
            <CategoryBadge label={category} />
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <SkillChip key={skill.name} {...skill} />
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-6 text-xs text-text-secondary">
        Also worked with: {SECONDARY_SKILLS.map((skill) => skill.name).join(', ')}.
      </p>
    </SectionWrapper>
  );
}
