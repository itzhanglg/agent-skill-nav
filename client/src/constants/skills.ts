import type { SkillFilterState, SkillSortKey } from '@client/src/types/skill';

export interface IndustryOption {
  ic: string;
  name: string;
}

export interface TypeOption {
  tc: string;
  name: string;
}

export interface SortOption {
  value: SkillSortKey;
  label: string;
}

export const INDUSTRY_NAMES: Record<string, string> = {
  G: '通用技能与工具',
  DEV: '软件开发',
  SEC: '网络安全',
  PROD: '产品设计与体验',
  MKT: '市场营销与增长',
  SAL: '销售与客户成功',
  EC: '电商与零售',
  FIN: '金融与财务',
  LAW: '法律与合规',
  HR: '人力资源与职业发展',
  EDU: '教育与科研',
  MED: '医疗健康',
  CNT: '内容创作与媒体',
  OFF: '办公与生产力',
  GAME: '游戏与3D',
  ENG: '建筑与工程制造',
  BIZ: '创业与经营管理',
  OTH: '其他行业',
};

export const INDUSTRIES: IndustryOption[] = Object.entries(INDUSTRY_NAMES).map(
  ([ic, name]) => ({ ic, name }),
);

export const TYPE_NAMES: Record<string, string> = {
  OFFI: '厂商官方技能包',
  COLL: '社区技能合集',
  PACK: '单一领域技能包',
  FRAM: '技能框架与方法论',
  TOOL: '技能管理与生态工具',
  LIST: '精选清单',
  TUT: '教程与课程',
  SCAN: '安全扫描与评测',
};

export const TYPES: TypeOption[] = Object.entries(TYPE_NAMES).map(([tc, name]) => ({
  tc,
  name,
}));

export const GRADES: string[] = ['S', 'A', 'B', 'C'];

export const MAINT_STATUSES: string[] = ['活跃', '一般', '停滞'];

export const SORT_OPTIONS: SortOption[] = [
  { value: 'stars', label: 'Star 最多' },
  { value: 'pushed', label: '最近更新' },
  { value: 'no', label: '编号顺序' },
];

export const PAGE_SIZE = 40;
export const COLLECT_DATE = '2026-12-26';
export const MIN_STARS = 500;

export const DEFAULT_FILTERS: SkillFilterState = {
  ic: '',
  tc: '',
  grade: '',
  official: false,
  maint: '',
  q: '',
  sort: 'stars',
};
