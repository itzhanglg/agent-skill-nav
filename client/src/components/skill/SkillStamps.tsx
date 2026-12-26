import { cn } from '@client/src/lib/utils';

const GRADE_STYLES: Record<string, string> = {
  S: 'border-primary bg-primary text-primary-foreground',
  A: 'border-primary/60 bg-background text-primary',
  B: 'border-border bg-background text-muted-foreground',
  C: 'border-border/70 bg-background text-muted-foreground/70',
};

export interface GradeStampProps {
  grade: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const GradeStamp = ({
  grade,
  size = 'sm',
  className,
}: GradeStampProps) => {
  return (
    <span
      aria-label={`推荐等级 ${grade}`}
      title={`推荐等级 ${grade}`}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-sm border font-mono font-semibold leading-none',
        size === 'md' ? 'h-6 w-6 text-xs' : 'h-5 w-5 text-[11px]',
        GRADE_STYLES[grade] ?? GRADE_STYLES.C,
        className,
      )}
    >
      {grade}
    </span>
  );
};

export const OfficialStamp = ({ className }: { className?: string }) => {
  return (
    <span
      className={cn(
        'inline-flex h-5 shrink-0 items-center rounded-sm border border-primary px-1.5 text-[10px] font-medium leading-none text-primary',
        className,
      )}
    >
      官方
    </span>
  );
};

const MAINT_DOT_STYLES: Record<string, string> = {
  活跃: 'bg-status-active',
  一般: 'bg-status-normal',
  停滞: 'bg-status-stale',
};

export const MaintDot = ({ maint }: { maint: string }) => {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
      <span
        className={cn(
          'h-1.5 w-1.5 shrink-0 rounded-full',
          MAINT_DOT_STYLES[maint] ?? 'bg-status-stale',
        )}
      />
      {maint}
    </span>
  );
};
