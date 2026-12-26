import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import {
  GradeStamp,
  OfficialStamp,
} from '@client/src/components/skill/SkillStamps';
import {
  formatStars,
  getFeaturedSkills,
  getIndustryName,
} from '@client/src/lib/skills';
import { cn } from '@client/src/lib/utils';
import type { SkillRecord } from '@client/src/types/skill';

const cardLabel = (index: number): string =>
  `NO.${String(index + 1).padStart(2, '0')}`;

const FeaturedShowcase = () => {
  const featured: SkillRecord[] = getFeaturedSkills();
  if (featured.length === 0) return null;

  return (
    <section aria-label="精选展台" className="rise mb-6">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <h2 className="font-display text-base font-bold">精选展台</h2>
          <span className="text-[11px] text-muted-foreground">
            厂商官方 · S 级推荐
          </span>
        </div>
        <Link
          to="/?official=1"
          className={cn(
            'inline-flex items-center gap-1 text-xs text-muted-foreground',
            'transition-colors hover:text-primary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'focus-visible:ring-offset-2',
          )}
        >
          全部官方技能
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {featured.map((skill: SkillRecord, index: number) => {
          const isLead: boolean = index === 0;
          const isOfficial: boolean = skill.official === '是';
          const repo: string = `${skill.owner}/${skill.name}`;
          const industry: string = getIndustryName(skill.ic);

          if (isLead) {
            return (
              <Link
                key={skill.no}
                to={`/skill/${skill.no}`}
                className={cn(
                  'lift group flex min-h-[196px] flex-col justify-between',
                  'rounded-lg border border-pine-deep bg-pine-deep p-4',
                  'text-primary-foreground',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  'focus-visible:ring-offset-2',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="tnum text-[11px] leading-none text-primary-foreground/70">
                    {cardLabel(index)} · {skill.no}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <GradeStamp
                      grade={skill.grade}
                      size="md"
                      className="border-primary-foreground bg-primary-foreground text-pine-deep"
                    />
                    {isOfficial ? (
                      <OfficialStamp className="border-primary-foreground/70 text-primary-foreground" />
                    ) : null}
                  </span>
                </div>

                <div className="mt-3 min-w-0">
                  <div className="break-words text-[18px] font-semibold leading-snug">
                    {repo}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-5 text-primary-foreground/75">
                    {skill.zh}
                  </p>
                </div>

                <div className="mt-3 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <div className="tnum text-2xl font-semibold leading-none">
                      {formatStars(skill.stars)}
                    </div>
                    <div className="mt-1.5 truncate text-[11px] text-primary-foreground/70">
                      {industry}
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-primary-foreground/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={skill.no}
              to={`/skill/${skill.no}`}
              className={cn(
                'lift group flex min-h-[196px] flex-col justify-between',
                'rounded-lg border border-border bg-background p-4',
                'hover:border-primary',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                'focus-visible:ring-offset-2',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="tnum text-[11px] leading-none text-muted-foreground">
                  {cardLabel(index)} · {skill.no}
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <GradeStamp grade={skill.grade} size="md" />
                  {isOfficial ? <OfficialStamp /> : null}
                </span>
              </div>

              <div className="mt-3 min-w-0">
                <div className="break-words text-[15px] font-semibold leading-snug">
                  {repo}
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {skill.zh}
                </p>
              </div>

              <div className="mt-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="tnum text-lg font-semibold leading-none text-primary">
                    {formatStars(skill.stars)}
                  </div>
                  <div className="mt-1.5 truncate text-xs text-muted-foreground">
                    {industry}
                  </div>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedShowcase;
