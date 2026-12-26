import type { MouseEvent } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

import {
  GradeStamp,
  MaintDot,
  OfficialStamp,
} from '@client/src/components/skill/SkillStamps';
import {
  formatStars,
  getIndustryName,
  getTypeName,
  parseTags,
} from '@client/src/lib/skills';
import type { SkillRecord } from '@client/src/types/skill';
import { UniversalLink } from '@lark-apaas/client-toolkit/components/UniversalLink';

export interface SkillRowProps {
  skill: SkillRecord;
}

const MAX_TAGS = 4;

const SkillRow = ({ skill }: SkillRowProps) => {
  const tags: string[] = parseTags(skill.tags).slice(0, MAX_TAGS);
  const repoLabel: string = `${skill.owner}/${skill.name}`;

  const handleExternalClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    event.stopPropagation();
  };

  return (
    <article className="group relative flex items-start gap-3 border-b border-border px-2 py-3 transition-colors hover:bg-accent/60">
      <span className="tnum hidden w-[58px] shrink-0 pt-0.5 text-[11px] text-muted-foreground sm:block">
        {skill.no}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <Link
            to={`/skill/${skill.no}`}
            className="break-words text-[15px] font-semibold leading-snug text-foreground after:absolute after:inset-0 after:content-[''] hover:text-primary focus-visible:text-primary"
          >
            {repoLabel}
          </Link>
          <GradeStamp grade={skill.grade} />
          {skill.official === '是' && <OfficialStamp />}
          <span className="hidden text-xs text-muted-foreground md:inline">
            {getIndustryName(skill.ic)}
          </span>
        </div>

        <p className="mt-1 line-clamp-1 text-[13px] text-muted-foreground">
          {skill.zh}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span>{skill.role}</span>
          <span aria-hidden="true">·</span>
          <span>{getTypeName(skill.tc)}</span>
          <span aria-hidden="true">·</span>
          <span>{skill.platforms}</span>
          <span aria-hidden="true">·</span>
          <MaintDot maint={skill.maint} />
          <span aria-hidden="true">·</span>
          <span>更新 {skill.pushed}</span>
        </div>

        {tags.length > 0 && (
          <div className="mt-2 hidden flex-wrap gap-1.5 md:flex">
            {tags.map((tag: string) => (
              <span
                key={tag}
                className="rounded-sm bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <span className="tnum inline-flex items-center gap-1 text-sm font-semibold text-foreground">
          <Star className="size-3 fill-primary text-primary" aria-hidden="true" />
          {formatStars(skill.stars)}
        </span>
        <UniversalLink
          to={skill.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`在 GitHub 打开 ${repoLabel}`}
          onClick={handleExternalClick}
          className="relative z-10 inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
        >
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </UniversalLink>
      </div>
    </article>
  );
};

export default SkillRow;
