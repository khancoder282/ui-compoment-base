import type { RouteObject } from 'react-router';

import { lazy } from 'react';

// ----------------------------------------------------------------------

export const Page404 = lazy(() => import('src/pages/page-not-found'));
export const ShowCasePage = lazy(() => import('src/pages/show-case'));

export const routesSection: RouteObject[] = [
  {
    path: '/',
    element: <ShowCasePage />,
  },
  { path: '*', element: <Page404 /> },
];
