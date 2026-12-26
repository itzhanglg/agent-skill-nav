import { SKILLS_PART_1 } from '@client/src/data/skills-part-1';
import { SKILLS_PART_2 } from '@client/src/data/skills-part-2';
import { SKILLS_PART_3 } from '@client/src/data/skills-part-3';
import { SKILLS_PART_4 } from '@client/src/data/skills-part-4';
import { SKILLS_PART_5 } from '@client/src/data/skills-part-5';
import { SKILLS_PART_6 } from '@client/src/data/skills-part-6';
import { SKILLS_PART_7 } from '@client/src/data/skills-part-7';
import { SKILLS_PART_8 } from '@client/src/data/skills-part-8';
import type {
  SkillFilterState,
  SkillRecord,
  SkillSortKey,
} from '@client/src/types/skill';
import { INDUSTRY_NAMES, TYPE_NAMES } from '@client/src/constants/skills';

export const SKILLS: SkillRecord[] = [
  ...SKILLS_PART_1,
  ...SKILLS_PART_2,
  ...SKILLS_PART_3,
  ...SKILLS_PART_4,
  ...SKILLS_PART_5,
  ...SKILLS_PART_6,
  ...SKILLS_PART_7,
  ...SKILLS_PART_8,
];
export const SKILL_TOTAL = SKILLS.length;

export function formatStars(stars: number): string {
  if (stars >= 100000) return `${Math.round(stars / 1000)}k`;
  if (stars >= 1000) return `${(stars / 1000).toFixed(1)}k`;
  return String(stars);
}

export function parseTags(tags: string): string[] {
  return tags
    .split('、')
    .map((tag: string) => tag.trim())
    .filter((tag: string) => tag.length > 0);
}

function countBy(key: 'ic' | 'tc' | 'grade'): Record<string, number> {
  const counts: Record<string, number> = {};
  SKILLS.forEach((skill: SkillRecord) => {
    counts[skill[key]] = (counts[skill[key]] ?? 0) + 1;
  });
  return counts;
}

export const INDUSTRY_COUNTS: Record<string, number> = countBy('ic');
export const TYPE_COUNTS: Record<string, number> = countBy('tc');
export const GRADE_COUNTS: Record<string, number> = countBy('grade');
export const OFFICIAL_COUNT = SKILLS.filter(
  (skill: SkillRecord) => skill.official === '是',
).length;

export function getIndustryName(ic: string): string {
  return INDUSTRY_NAMES[ic] ?? ic;
}

export function getTypeName(tc: string): string {
  return TYPE_NAMES[tc] ?? tc;
}

export function filterSkills(
  skills: SkillRecord[],
  filters: SkillFilterState,
): SkillRecord[] {
  const q = filters.q.trim().toLowerCase();
  return skills.filter((skill: SkillRecord) => {
    if (filters.ic && skill.ic !== filters.ic) return false;
    if (filters.tc && skill.tc !== filters.tc) return false;
    if (filters.grade && skill.grade !== filters.grade) return false;
    if (filters.official && skill.official !== '是') return false;
    if (filters.maint && skill.maint !== filters.maint) return false;
    if (q) {
      const haystack = [
        skill.owner,
        skill.name,
        skill.zh,
        skill.desc,
        skill.tags,
        skill.role,
        skill.platforms,
        skill.industry,
        skill.type,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function sortSkills(
  skills: SkillRecord[],
  sort: SkillSortKey,
): SkillRecord[] {
  const list = [...skills];
  if (sort === 'pushed') {
    list.sort(
      (a: SkillRecord, b: SkillRecord) =>
        b.pushed.localeCompare(a.pushed) || b.stars - a.stars,
    );
  } else if (sort === 'no') {
    list.sort((a: SkillRecord, b: SkillRecord) => a.no.localeCompare(b.no));
  } else {
    list.sort(
      (a: SkillRecord, b: SkillRecord) =>
        b.stars - a.stars || a.no.localeCompare(b.no),
    );
  }
  return list;
}

export function getFilteredSkills(
  skills: SkillRecord[],
  filters: SkillFilterState,
): SkillRecord[] {
  return sortSkills(filterSkills(skills, filters), filters.sort);
}

export function findSkillByNo(no: string): SkillRecord | undefined {
  const key = no.trim().toUpperCase();
  return SKILLS.find((skill: SkillRecord) => skill.no === key);
}

export function getFeaturedSkills(): SkillRecord[] {
  return SKILLS.filter(
    (skill: SkillRecord) => skill.official === '是' && skill.grade === 'S',
  )
    .sort((a: SkillRecord, b: SkillRecord) => b.stars - a.stars)
    .slice(0, 4);
}

export function getSameIndustryTop(
  skill: SkillRecord,
  limit = 5,
): SkillRecord[] {
  return SKILLS.filter(
    (item: SkillRecord) => item.ic === skill.ic && item.no !== skill.no,
  )
    .sort((a: SkillRecord, b: SkillRecord) => b.stars - a.stars)
    .slice(0, limit);
}
