import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from '@tanstack/react-router';
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router';

import Components from './pages/Components';
import Confirmation from './pages/Confirmation';
import Home from './pages/Home';
import Layout from './pages/Layout';
import NewRefund from './pages/NewRefund';
import RefundDetails from './pages/RefundDetails';

const rootRoute = createRootRoute({
  component: () => (
    <NuqsAdapter>
      <Outlet />
    </NuqsAdapter>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'layout',
  component: Layout,
});

const componentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/components',
  component: Components,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/',
  component: Home,
});

const newRefundRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/new-refund',
  component: NewRefund,
});

const confirmationRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/confirmation',
  component: Confirmation,
});

const refundDetailsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/refunds/$id',
  component: RefundDetails,
});

const routeTree = rootRoute.addChildren([
  componentsRoute,
  layoutRoute.addChildren([
    homeRoute,
    newRefundRoute,
    confirmationRoute,
    refundDetailsRoute,
  ]),
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
