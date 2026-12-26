import { SearchX } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@client/src/components/ui/empty';
import type { SkillRecord } from '@client/src/types/skill';
import SkillRow from './SkillRow';

export interface SkillListProps {
  skills: SkillRecord[];
  totalCount: number;
  hasMore: boolean;
  loadMore: () => void;
  clearFilters: () => void;
}

const SkillList = ({
  skills,
  totalCount,
  hasMore,
  loadMore,
  clearFilters,
}: SkillListProps) => {
  if (skills.length === 0) {
    return (
      <section aria-label="技能目录列表" className="mt-4">
        <Empty className="border border-dashed border-border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>没有匹配的技能项目</EmptyTitle>
            <EmptyDescription>
              换个关键词或减少筛选条件试试
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              清空筛选
            </Button>
          </EmptyContent>
        </Empty>
      </section>
    );
  }

  const remaining: number = totalCount - skills.length;

  return (
    <section aria-label="技能目录列表" className="mt-4">
      <div className="border-t border-border">
        {skills.map((skill: SkillRecord) => (
          <SkillRow key={skill.id} skill={skill} />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 py-6">
        <p className="text-xs text-muted-foreground">
          已显示 <span className="tnum">{skills.length}</span> /{' '}
          <span className="tnum">{totalCount}</span>
        </p>
        {hasMore && (
          <Button variant="outline" size="sm" onClick={loadMore}>
            加载更多（还有 <span className="tnum">{remaining}</span> 个）
          </Button>
        )}
      </div>
    </section>
  );
};

export default SkillList;
