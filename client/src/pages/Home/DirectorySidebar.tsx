import { useId } from 'react';
import { X } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';
import { Checkbox } from '@client/src/components/ui/checkbox';
import {
  GRADES,
  INDUSTRIES,
  TYPES,
} from '@client/src/constants/skills';
import {
  GRADE_COUNTS,
  INDUSTRY_COUNTS,
  OFFICIAL_COUNT,
  SKILL_TOTAL,
  TYPE_COUNTS,
} from '@client/src/lib/skills';
import type {
  IndustryOption,
  TypeOption,
} from '@client/src/constants/skills';
import type { SkillFilterChange } from '@client/src/hooks/useSkillFilters';
import { cn } from '@client/src/lib/utils';
import type { SkillFilterState } from '@client/src/types/skill';

export interface DirectorySidebarProps {
  filters: SkillFilterState;
  activeFilterCount: number;
  setFilter: SkillFilterChange;
  toggleOfficial: () => void;
  clearFilters: () => void;
}

const SECTION_TITLE_CLASS =
  'mb-2 text-[11px] font-medium tracking-wide text-muted-foreground';

interface DirectoryRowProps {
  code: string;
  name: string;
  count: number;
  selected: boolean;
  compact?: boolean;
  onClick: () => void;
}

const DirectoryRow = ({
  code,
  name,
  count,
  selected,
  compact = false,
  onClick,
}: DirectoryRowProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'relative flex w-full items-center rounded-sm py-1.5 pl-2 pr-1 text-left transition-colors',
        compact ? 'text-[12px]' : 'text-[13px]',
        selected
          ? 'bg-accent font-semibold text-accent-foreground before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:content-[""] before:rounded-sm before:bg-primary'
          : 'text-foreground hover:bg-muted',
      )}
    >
      <span className="w-[34px] shrink-0 font-mono text-[10px] font-normal text-muted-foreground">
        {code}
      </span>
      <span className="min-w-0 truncate">{name}</span>
      <span className="leader" aria-hidden="true" />
      <span className="tnum shrink-0 text-[11px] font-normal text-muted-foreground">
        {count}
      </span>
    </button>
  );
};

interface GradeButtonProps {
  label: string;
  count: number;
  selected: boolean;
  onClick: () => void;
}

const GradeButton = ({
  label,
  count,
  selected,
  onClick,
}: GradeButtonProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex min-w-[44px] flex-1 flex-col items-center gap-0.5 rounded-sm border px-1.5 py-1 transition-colors',
        selected
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border text-foreground hover:bg-muted',
      )}
    >
      <span className="text-xs font-semibold leading-none">{label}</span>
      <span className="tnum text-[10px] leading-none opacity-80">{count}</span>
    </button>
  );
};

const DirectorySidebar = ({
  filters,
  activeFilterCount,
  setFilter,
  toggleOfficial,
  clearFilters,
}: DirectorySidebarProps) => {
  const officialCheckboxId: string = useId();

  return (
    <div className="text-[13px]">
      <section aria-label="行业目录">
        <h2 className={SECTION_TITLE_CLASS}>行业目录</h2>
        <div className="flex flex-col gap-0.5">
          <DirectoryRow
            code=""
            name="全部行业"
            count={SKILL_TOTAL}
            selected={!filters.ic}
            onClick={() => setFilter('ic', '')}
          />
          {INDUSTRIES.map((industry: IndustryOption) => (
            <DirectoryRow
              key={industry.ic}
              code={industry.ic}
              name={industry.name}
              count={INDUSTRY_COUNTS[industry.ic] ?? 0}
              selected={filters.ic === industry.ic}
              onClick={() => setFilter('ic', industry.ic)}
            />
          ))}
        </div>
      </section>

      <section aria-label="技能类型" className="mt-4 border-t border-border pt-4">
        <h2 className={SECTION_TITLE_CLASS}>技能类型</h2>
        <div className="flex flex-col gap-0.5">
          <DirectoryRow
            code=""
            name="全部类型"
            count={SKILL_TOTAL}
            selected={!filters.tc}
            compact
            onClick={() => setFilter('tc', '')}
          />
          {TYPES.map((type: TypeOption) => (
            <DirectoryRow
              key={type.tc}
              code={type.tc}
              name={type.name}
              count={TYPE_COUNTS[type.tc] ?? 0}
              selected={filters.tc === type.tc}
              compact
              onClick={() => setFilter('tc', type.tc)}
            />
          ))}
        </div>
      </section>

      <section aria-label="推荐等级" className="mt-4 border-t border-border pt-4">
        <h2 className={SECTION_TITLE_CLASS}>推荐等级</h2>
        <div className="flex flex-wrap gap-1.5">
          <GradeButton
            label="全部"
            count={SKILL_TOTAL}
            selected={!filters.grade}
            onClick={() => setFilter('grade', '')}
          />
          {GRADES.map((grade: string) => (
            <GradeButton
              key={grade}
              label={grade}
              count={GRADE_COUNTS[grade] ?? 0}
              selected={filters.grade === grade}
              onClick={() => setFilter('grade', grade)}
            />
          ))}
        </div>
      </section>

      <section aria-label="其他" className="mt-4 border-t border-border pt-4">
        <h2 className={SECTION_TITLE_CLASS}>其他</h2>
        <div className="flex items-start gap-2">
          <Checkbox
            id={officialCheckboxId}
            checked={filters.official}
            onCheckedChange={() => toggleOfficial()}
            className="mt-0.5"
            aria-label="仅看厂商官方"
          />
          <label
            htmlFor={officialCheckboxId}
            className="cursor-pointer text-[13px] leading-snug text-foreground"
          >
            仅看厂商官方（<span className="tnum">{OFFICIAL_COUNT}</span>）
          </label>
        </div>
      </section>

      {activeFilterCount > 0 && (
        <div className="mt-4 border-t border-border pt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="w-full justify-start text-muted-foreground"
          >
            <X aria-hidden="true" />
            清空筛选
          </Button>
        </div>
      )}
    </div>
  );
};

export default DirectorySidebar;
