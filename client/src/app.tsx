import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import Layout from './components/Layout';
import HomePage from './pages/Home';
import NotFound from './pages/NotFound/NotFound';
import { Skeleton } from '@client/src/components/ui/skeleton';

const SkillDetailPage = lazy(() => import('./pages/SkillDetail'));

const DetailFallback = () => (
  <div className="mx-auto max-w-[1100px] px-4 py-8 md:px-6">
    <Skeleton className="h-4 w-24" />
    <Skeleton className="mt-5 h-4 w-40" />
    <Skeleton className="mt-3 h-9 w-2/3" />
    <Skeleton className="mt-4 h-4 w-1/2" />
    <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
      <Skeleton className="h-20" />
    </div>
    <Skeleton className="mt-8 h-32 w-full" />
  </div>
);

const page = (element: React.ReactNode) => (
  <Suspense fallback={<DetailFallback />}>{element}</Suspense>
);

const RoutesComponent = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="skill/:no" element={page(<SkillDetailPage />)} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default RoutesComponent;
