import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';

import {
  GradeStamp,
  MaintDot,
  OfficialStamp,
} from '@client/src/components/skill/SkillStamps';
import { Button } from '@client/src/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@client/src/components/ui/empty';
import {
  findSkillByNo,
  formatStars,
  getIndustryName,
  getSameIndustryTop,
  getTypeName,
  parseTags,
} from '@client/src/lib/skills';
import { cn } from '@client/src/lib/utils';
import type { SkillRecord } from '@client/src/types/skill';
import { UniversalLink } from '@lark-apaas/client-toolkit/components/UniversalLink';

const BACK_LINK_CLASS = cn(
  'inline-flex items-center gap-1.5 text-sm text-muted-foreground',
  'transition-colors hover:text-primary',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2',
);

interface MetricCellProps {
  label: string;
  children: ReactNode;
}

const MetricCell = ({ label, children }: MetricCellProps) => (
  <div className="bg-background p-3.5">
    <div className="text-[11px] leading-none text-muted-foreground">{label}</div>
    <div className="mt-2 text-sm font-medium">{children}</div>
  </div>
);

const NotFoundState = ({ no }: { no: string }) => (
  <main className="rise mx-auto max-w-[1100px] px-4 py-8 md:px-6">
    <Link to="/" className={BACK_LINK_CLASS}>
      <ArrowLeft className="size-4" />
      返回目录
    </Link>

    <Empty className="mt-6 border border-solid border-border bg-background">
      <EmptyHeader>
        <div className="tnum mb-1 text-3xl font-semibold text-muted-foreground">
          {no.toUpperCase()}
        </div>
        <EmptyTitle className="font-display text-lg font-bold">
          未找到这个技能项目
        </EmptyTitle>
        <EmptyDescription>编号 {no} 不在当前目录中</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link to="/">返回技能目录</Link>
        </Button>
      </EmptyContent>
    </Empty>
  </main>
);

const SkillDetailPage = () => {
  const { no } = useParams<{ no: string }>();
  const rawNo: string = no ?? '';
  const skill: SkillRecord | undefined = findSkillByNo(rawNo);

  if (!skill) {
    return <NotFoundState no={rawNo} />;
  }

  const repo: string = `${skill.owner}/${skill.name}`;
  const industryName: string = getIndustryName(skill.ic);
  const typeName: string = getTypeName(skill.tc);
  const tags: string[] = parseTags(skill.tags);
  const desc: string = skill.desc.trim();
  const sameIndustry: SkillRecord[] = getSameIndustryTop(skill, 5);

  return (
    <main className="rise mx-auto max-w-[1100px] px-4 py-8 md:px-6">
      <Link to="/" className={BACK_LINK_CLASS}>
        <ArrowLeft className="size-4" />
        返回目录
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="tnum text-sm font-semibold text-primary">
          {skill.no}
        </span>
        <GradeStamp grade={skill.grade} size="md" />
        {skill.official === '是' ? <OfficialStamp /> : null}
        <span className="text-xs text-muted-foreground">
          {industryName} · {typeName}
        </span>
      </div>

      <h1 className="font-display mt-2 break-words text-2xl font-bold tracking-tight md:text-3xl">
        {repo}
      </h1>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{skill.zh}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button asChild>
          <UniversalLink to={skill.url} target="_blank" rel="noreferrer">
            在 GitHub 查看
            <ExternalLink className="size-4" />
          </UniversalLink>
        </Button>
        <Button variant="outline" asChild>
          <Link to={`/?ic=${skill.ic}`}>浏览同行业</Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        <MetricCell label="Star 数">
          <span className="tnum text-xl font-semibold">
            {formatStars(skill.stars)}
          </span>
          <span className="tnum ml-1.5 text-[11px] font-normal text-muted-foreground">
            {skill.stars.toLocaleString()}
          </span>
        </MetricCell>
        <MetricCell label="所属行业">{industryName}</MetricCell>
        <MetricCell label="技能类型">{typeName}</MetricCell>
        <MetricCell label="维护状态">
          <MaintDot maint={skill.maint} />
        </MetricCell>
        <MetricCell label="最近更新">
          <span className="tnum">{skill.pushed}</span>
        </MetricCell>
        <MetricCell label="主要语言">{skill.lang}</MetricCell>
        <MetricCell label="许可证">
          <span className="break-words">{skill.license}</span>
        </MetricCell>
        <MetricCell label="适用平台">
          <span className="break-words">{skill.platforms}</span>
        </MetricCell>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <section>
            <h2 className="text-xs text-muted-foreground">中文速览</h2>
            <p className="mt-2 break-words text-sm leading-6">{skill.zh}</p>
          </section>

          <section className="mt-5 border-t border-border pt-5">
            <h2 className="text-xs text-muted-foreground">项目简介</h2>
            <p className="mt-2 break-words text-sm leading-6">
              {desc.length > 0 ? desc : '暂无简介'}
            </p>
          </section>

          {tags.length > 0 ? (
            <section className="mt-5 border-t border-border pt-5">
              <h2 className="text-xs text-muted-foreground">标签</h2>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {tags.map((tag: string) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-border bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
                  >
                    #{tag}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="min-w-0">
          <div className="overflow-hidden rounded-lg border border-border">
            <div className="flex items-baseline justify-between gap-2 border-b border-border px-3.5 py-3">
              <h2 className="text-xs text-muted-foreground">
                同行业其他项目
              </h2>
              <span className="truncate text-xs text-muted-foreground">
                {industryName}
              </span>
            </div>

            {sameIndustry.length === 0 ? (
              <p className="px-3.5 py-5 text-xs text-muted-foreground">
                该行业暂无其他项目
              </p>
            ) : (
              <ul>
                {sameIndustry.map((item: SkillRecord, index: number) => (
                  <li
                    key={item.no}
                    className="border-b border-border last:border-b-0"
                  >
                    <Link
                      to={`/skill/${item.no}`}
                      className={cn(
                        'flex items-center gap-2 px-3.5 py-2.5',
                        'transition-colors hover:bg-accent focus-visible:bg-accent',
                        'focus-visible:outline-none',
                      )}
                    >
                      <span className="tnum w-4 shrink-0 text-[11px] text-muted-foreground">
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[13px]">
                        {item.owner}/{item.name}
                      </span>
                      <span className="tnum shrink-0 text-xs text-primary">
                        {formatStars(item.stars)}
                      </span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};

export default SkillDetailPage;
