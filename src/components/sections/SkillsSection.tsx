import {
  BarChart3,
  Bot,
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/content/skills";
import { FadeIn } from "@/components/animations/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const GROUP_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  "ai-ml": Brain,
  "data-science": BarChart3,
  "data-engineering": Database,
  genai: Bot,
  frameworks: Layers,
  visualization: Cpu,
  "tooling-research": Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Expertise"
            title="Core Domains & Engineering Stack"
            description="Verified programming languages, machine learning workflows, data engineering pipelines, and full-stack frameworks applied across research and academic engineering projects."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <FadeIn key={group.id} delay={Math.min(idx * 0.03, 0.2)}>
                <div className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {group.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
