import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  DEFAULT_FILTERS,
  GRADES,
  INDUSTRIES,
  MAINT_STATUSES,
  PAGE_SIZE,
  SORT_OPTIONS,
  TYPES,
} from '@client/src/constants/skills';
import type {
  IndustryOption,
  SortOption,
  TypeOption,
} from '@client/src/constants/skills';
import { getFilteredSkills, SKILLS, SKILL_TOTAL } from '@client/src/lib/skills';
import type {
  SkillFilterState,
  SkillRecord,
  SkillSortKey,
} from '@client/src/types/skill';

const INDUSTRY_CODES: string[] = INDUSTRIES.map(
  (item: IndustryOption) => item.ic,
);
const TYPE_CODES: string[] = TYPES.map((item: TypeOption) => item.tc);

/** 合法值之外的 URL 参数按默认值处理。 */
function pickAllowed(value: string | null, allowed: string[]): string {
  if (value && allowed.includes(value)) return value;
  return '';
}

function pickSort(value: string | null): SkillSortKey {
  const matched: SortOption | undefined = SORT_OPTIONS.find(
    (option: SortOption) => option.value === value,
  );
  return matched ? matched.value : DEFAULT_FILTERS.sort;
}

export type SkillFilterKey = keyof SkillFilterState;

export type SkillFilterChange = <K extends SkillFilterKey>(
  key: K,
  value: SkillFilterState[K],
) => void;

export interface UseSkillFiltersResult {
  filters: SkillFilterState;
  filtered: SkillRecord[];
  total: number;
  hasActiveFilter: boolean;
  activeFilterCount: number;
  visibleSkills: SkillRecord[];
  hasMore: boolean;
  loadMore: () => void;
  setFilter: SkillFilterChange;
  toggleOfficial: () => void;
  clearOne: (key: SkillFilterKey) => void;
  clearFilters: () => void;
}

export function useSkillFilters(): UseSkillFiltersResult {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<SkillFilterState>(() => {
    return {
      ic: pickAllowed(searchParams.get('ic'), INDUSTRY_CODES),
      tc: pickAllowed(searchParams.get('tc'), TYPE_CODES),
      grade: pickAllowed(searchParams.get('grade'), GRADES),
      official: searchParams.get('official') === '1',
      maint: pickAllowed(searchParams.get('maint'), MAINT_STATUSES),
      q: searchParams.get('q') ?? '',
      sort: pickSort(searchParams.get('sort')),
    };
  }, [searchParams]);

  const filtered = useMemo<SkillRecord[]>(
    () => getFilteredSkills(SKILLS, filters),
    [filters],
  );

  const writeFilters = useCallback(
    (next: SkillFilterState) => {
      const params = new URLSearchParams();
      if (next.ic) params.set('ic', next.ic);
      if (next.tc) params.set('tc', next.tc);
      if (next.grade) params.set('grade', next.grade);
      if (next.official) params.set('official', '1');
      if (next.maint) params.set('maint', next.maint);
      if (next.q) params.set('q', next.q);
      if (next.sort !== DEFAULT_FILTERS.sort) params.set('sort', next.sort);
      setSearchParams(params, { replace: true });
    },
    [setSearchParams],
  );

  const setFilter = useCallback(
    <K extends SkillFilterKey>(key: K, value: SkillFilterState[K]): void => {
      const next: SkillFilterState = { ...filters };
      next[key] = value;
      writeFilters(next);
    },
    [filters, writeFilters],
  );

  const toggleOfficial = useCallback(() => {
    writeFilters({ ...filters, official: !filters.official });
  }, [filters, writeFilters]);

  const clearOne = useCallback(
    (key: SkillFilterKey) => {
      const next: SkillFilterState = { ...filters };
      switch (key) {
        case 'ic':
          next.ic = DEFAULT_FILTERS.ic;
          break;
        case 'tc':
          next.tc = DEFAULT_FILTERS.tc;
          break;
        case 'grade':
          next.grade = DEFAULT_FILTERS.grade;
          break;
        case 'official':
          next.official = DEFAULT_FILTERS.official;
          break;
        case 'maint':
          next.maint = DEFAULT_FILTERS.maint;
          break;
        case 'q':
          next.q = DEFAULT_FILTERS.q;
          break;
        case 'sort':
          next.sort = DEFAULT_FILTERS.sort;
          break;
      }
      writeFilters(next);
    },
    [filters, writeFilters],
  );

  const clearFilters = useCallback(() => {
    writeFilters({ ...DEFAULT_FILTERS, sort: filters.sort });
  }, [filters.sort, writeFilters]);

  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters]);

  const visibleSkills = useMemo<SkillRecord[]>(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount],
  );

  const loadMore = useCallback(() => {
    setVisibleCount((count: number) => count + PAGE_SIZE);
  }, []);

  const hasActiveFilter: boolean = Boolean(
    filters.ic ||
      filters.tc ||
      filters.grade ||
      filters.official ||
      filters.maint ||
      filters.q.trim(),
  );

  const activeParts: string[] = [
    filters.ic,
    filters.tc,
    filters.grade,
    filters.official ? '1' : '',
    filters.maint,
    filters.q.trim(),
  ];
  const activeFilterCount: number = activeParts.filter(
    (part: string) => part.length > 0,
  ).length;

  return {
    filters,
    filtered,
    total: SKILL_TOTAL,
    hasActiveFilter,
    activeFilterCount,
    visibleSkills,
    hasMore: visibleSkills.length < filtered.length,
    loadMore,
    setFilter,
    toggleOfficial,
    clearOne,
    clearFilters,
  };
}
