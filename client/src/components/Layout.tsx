import { Link, Outlet } from 'react-router-dom';

import { COLLECT_DATE, MIN_STARS } from '@client/src/constants/skills';
import { SKILL_TOTAL } from '@client/src/lib/skills';

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-baseline gap-3">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight transition-colors hover:text-primary"
            >
              Agent Skill 推荐导航
            </Link>
            <span className="tnum hidden text-[11px] uppercase tracking-wider text-muted-foreground sm:inline">
              {SKILL_TOTAL} skills · {COLLECT_DATE}
            </span>
          </div>
          <div className="tnum hidden text-[11px] text-muted-foreground md:block">
            GitHub Star ≥ {MIN_STARS}
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
};

export default Layout;
