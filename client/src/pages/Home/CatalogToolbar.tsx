import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';
import { Input } from '@client/src/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@client/src/components/ui/select';
import {
  MAINT_STATUSES,
  SORT_OPTIONS,
} from '@client/src/constants/skills';
import type { SortOption } from '@client/src/constants/skills';
import type {
  SkillFilterChange,
  SkillFilterKey,
} from '@client/src/hooks/useSkillFilters';
import { getIndustryName, getTypeName } from '@client/src/lib/skills';
import type { SkillFilterState } from '@client/src/types/skill';

export interface CatalogToolbarProps {
  filters: SkillFilterState;
  resultCount: number;
  total: number;
  activeFilterCount: number;
  setFilter: SkillFilterChange;
  clearOne: (key: SkillFilterKey) => void;
  clearFilters: () => void;
}

interface FilterChip {
  key: SkillFilterKey;
  label: string;
}

const CatalogToolbar = ({
  filters,
  resultCount,
  total,
  activeFilterCount,
  setFilter,
  clearOne,
  clearFilters,
}: CatalogToolbarProps) => {
  const [draft, setDraft] = useState<string>(filters.q);
  const composingRef = useRef<boolean>(false);

  useEffect(() => {
    setDraft(filters.q);
  }, [filters.q]);

  const submitSearch = (value: string): void => {
    const next: string = value.trim() ? value : '';
    setDraft(next);
    if (next !== filters.q) setFilter('q', next);
  };

  const handleKeywordChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft(event.target.value);
  };

  const handleKeywordKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key !== 'Enter') return;
    if (event.nativeEvent.isComposing || composingRef.current) return;
    event.preventDefault();
    submitSearch(event.currentTarget.value);
  };

  const handleKeywordClear = (): void => {
    setDraft('');
    if (filters.q) setFilter('q', '');
  };

  const chips = useMemo<FilterChip[]>(() => {
    const list: FilterChip[] = [];
    if (filters.ic) {
      list.push({ key: 'ic', label: `行业：${getIndustryName(filters.ic)}` });
    }
    if (filters.tc) {
      list.push({ key: 'tc', label: `类型：${getTypeName(filters.tc)}` });
    }
    if (filters.grade) {
      list.push({ key: 'grade', label: `等级：${filters.grade}` });
    }
    if (filters.official) {
      list.push({ key: 'official', label: '仅看厂商官方' });
    }
    if (filters.maint) {
      list.push({ key: 'maint', label: `维护：${filters.maint}` });
    }
    const keyword: string = filters.q.trim();
    if (keyword) {
      list.push({ key: 'q', label: `搜索：${keyword}` });
    }
    return list;
  }, [filters]);

  const handleSortChange = (value: string): void => {
    const matched: SortOption | undefined = SORT_OPTIONS.find(
      (option: SortOption) => option.value === value,
    );
    if (matched) setFilter('sort', matched.value);
  };

  const handleMaintChange = (value: string): void => {
    setFilter('maint', MAINT_STATUSES.includes(value) ? value : '');
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative w-full sm:min-w-[220px] sm:flex-1">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={draft}
            onChange={handleKeywordChange}
            onKeyDown={handleKeywordKeyDown}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onCompositionEnd={() => {
              composingRef.current = false;
            }}
            placeholder="搜索仓库、中文速览、标签、场景…"
            aria-label="搜索技能，按回车执行搜索"
            className="pl-8 pr-8 text-sm"
          />
          {(draft || filters.q) && (
            <button
              type="button"
              aria-label="清除搜索"
              onClick={handleKeywordClear}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Select value={filters.sort} onValueChange={handleSortChange}>
            <SelectTrigger aria-label="排序方式" className="w-[140px]">
              <SelectValue placeholder="排序方式" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option: SortOption) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.maint} onValueChange={handleMaintChange}>
            <SelectTrigger aria-label="维护状态" className="w-[120px]">
              <SelectValue placeholder="全部状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">全部状态</SelectItem>
              {MAINT_STATUSES.map((status: string) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <p className="text-xs text-muted-foreground sm:ml-auto">
            共 <span className="tnum">{resultCount}</span> 个项目
            {activeFilterCount > 0 && (
              <>
                {' / 全部 '}
                <span className="tnum">{total}</span>
              </>
            )}
          </p>
        </div>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {chips.map((chip: FilterChip) => (
            <span
              key={chip.key}
              className="inline-flex max-w-full items-center gap-1 rounded-sm border border-border bg-muted px-1.5 py-0.5 text-[11px] text-foreground"
            >
              <span className="truncate">{chip.label}</span>
              <button
                type="button"
                aria-label={`移除筛选 ${chip.label}`}
                onClick={() => clearOne(chip.key)}
                className="rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          ))}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            清空全部
          </Button>
        </div>
      )}
    </div>
  );
};

export default CatalogToolbar;
