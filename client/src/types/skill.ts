export interface SkillRecord {
  id: string;
  owner: string;
  name: string;
  no: string;
  url: string;
  stars: number;
  industry: string;
  ic: string;
  role: string;
  type: string;
  tc: string;
  platforms: string;
  zh: string;
  desc: string;
  tags: string;
  grade: string;
  maint: string;
  lang: string;
  license: string;
  pushed: string;
  official: string;
}

export type SkillSortKey = 'stars' | 'pushed' | 'no';

export interface SkillFilterState {
  ic: string;
  tc: string;
  grade: string;
  official: boolean;
  maint: string;
  q: string;
  sort: SkillSortKey;
}
