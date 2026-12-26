import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@client/src/components/ui/sheet';
import { INDUSTRIES } from '@client/src/constants/skills';
import type { IndustryOption } from '@client/src/constants/skills';
import { useSkillFilters } from '@client/src/hooks/useSkillFilters';
import { cn } from '@client/src/lib/utils';
import CatalogToolbar from './CatalogToolbar';
import DirectorySidebar from './DirectorySidebar';
import FeaturedShowcase from './FeaturedShowcase';
import SkillList from './SkillList';

const HomePage = () => {
  const {
    filters,
    filtered,
    total,
    hasActiveFilter,
    activeFilterCount,
    visibleSkills,
    hasMore,
    loadMore,
    setFilter,
    toggleOfficial,
    clearOne,
    clearFilters,
  } = useSkillFilters();

  const [sheetOpen, setSheetOpen] = useState<boolean>(false);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 md:py-8">
      <h1 className="sr-only">技谱 · GitHub Skill 项目导航</h1>
      <div className="grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            <DirectorySidebar
              filters={filters}
              activeFilterCount={activeFilterCount}
              setFilter={setFilter}
              toggleOfficial={toggleOfficial}
              clearFilters={clearFilters}
            />
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-col gap-3 lg:hidden">
            <div className="flex items-center gap-2">
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    <SlidersHorizontal aria-hidden="true" />
                    行业与筛选
                    {activeFilterCount > 0 && (
                      <span className="tnum rounded-full bg-primary px-1.5 text-[10px] font-semibold leading-4 text-primary-foreground">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="left"
                  className="w-[280px] max-w-[85vw] gap-3 p-4 sm:max-w-[280px]"
                >
                  <SheetHeader className="p-0">
                    <SheetTitle className="font-display text-base">
                      行业与筛选
                    </SheetTitle>
                  </SheetHeader>
                  <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                    <DirectorySidebar
                      filters={filters}
                      activeFilterCount={activeFilterCount}
                      setFilter={setFilter}
                      toggleOfficial={toggleOfficial}
                      clearFilters={clearFilters}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex w-full gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                aria-pressed={!filters.ic}
                onClick={() => setFilter('ic', '')}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-sm border px-2.5 py-1 text-xs transition-colors',
                  !filters.ic
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-foreground hover:bg-muted',
                )}
              >
                全部
              </button>
              {INDUSTRIES.map((industry: IndustryOption) => (
                <button
                  key={industry.ic}
                  type="button"
                  aria-pressed={filters.ic === industry.ic}
                  onClick={() => setFilter('ic', industry.ic)}
                  className={cn(
                    'shrink-0 whitespace-nowrap rounded-sm border px-2.5 py-1 text-xs transition-colors',
                    filters.ic === industry.ic
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-foreground hover:bg-muted',
                  )}
                >
                  {industry.name}
                </button>
              ))}
            </div>
          </div>

          {!hasActiveFilter && <FeaturedShowcase />}

          <CatalogToolbar
            filters={filters}
            resultCount={filtered.length}
            total={total}
            activeFilterCount={activeFilterCount}
            setFilter={setFilter}
            clearOne={clearOne}
            clearFilters={clearFilters}
          />

          <SkillList
            skills={visibleSkills}
            totalCount={filtered.length}
            hasMore={hasMore}
            loadMore={loadMore}
            clearFilters={clearFilters}
          />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
