import { createBrowserRouter } from 'react-router'
import {
  GuestOnlyLayout,
  RequireAuthLayout,
  RequireSessionLayout,
} from '@/features/auth/require-auth'
import { RouteLoading } from '@/components/layout/route-loading'

/**
 * Every route is code-split with `lazy`, so the first paint only ships the shell.
 * Section modules are scaffolded in phase 1 and implemented in later phases.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    hydrateFallbackElement: <RouteLoading />,
    lazy: () =>
      import('@/components/layout/public-layout').then((module) => ({
        Component: module.PublicLayout,
      })),
    children: [
      {
        index: true,
        lazy: () =>
          import('@/features/marketing/home-page').then((module) => ({
            Component: module.HomePage,
          })),
      },
      {
        path: 'features',
        lazy: () =>
          import('@/features/marketing/features-page').then((module) => ({
            Component: module.FeaturesPage,
          })),
      },
      {
        path: 'pricing',
        lazy: () =>
          import('@/features/marketing/pricing-page').then((module) => ({
            Component: module.PricingPage,
          })),
      },
      {
        path: 'faq',
        lazy: () =>
          import('@/features/marketing/faq-page').then((module) => ({
            Component: module.FaqPage,
          })),
      },
    ],
  },
  {
    path: '/login',
    hydrateFallbackElement: <RouteLoading />,
    Component: GuestOnlyLayout,
    children: [
      {
        index: true,
        lazy: () =>
          import('@/features/auth/login-page').then((module) => ({
            Component: module.LoginPage,
          })),
      },
    ],
  },
  {
    path: '/signup',
    hydrateFallbackElement: <RouteLoading />,
    Component: GuestOnlyLayout,
    children: [
      {
        index: true,
        lazy: () =>
          import('@/features/auth/signup-page').then((module) => ({
            Component: module.SignUpPage,
          })),
      },
    ],
  },
  {
    path: '/onboarding',
    hydrateFallbackElement: <RouteLoading />,
    Component: RequireSessionLayout,
    children: [
      {
        index: true,
        lazy: () =>
          import('@/features/auth/onboarding-page').then((module) => ({
            Component: module.OnboardingPage,
          })),
      },
    ],
  },
  {
    path: '/app',
    hydrateFallbackElement: <RouteLoading />,
    Component: RequireAuthLayout,
    children: [
      {
        lazy: () =>
          import('@/components/layout/app-layout').then((module) => ({
            Component: module.AppLayout,
          })),
        children: [
          {
            index: true,
            lazy: () =>
              import('@/features/app/overview-page').then((module) => ({
                Component: module.OverviewPage,
              })),
          },
          {
            path: 'events',
            lazy: () =>
              import('@/features/app/events-page').then((module) => ({
                Component: module.EventsPage,
              })),
          },
          {
            path: 'funnels',
            lazy: () =>
              import('@/features/app/funnels-page').then((module) => ({
                Component: module.FunnelsPage,
              })),
          },
          {
            path: 'retention',
            lazy: () =>
              import('@/features/app/retention-page').then((module) => ({
                Component: module.RetentionPage,
              })),
          },
          {
            path: 'segments',
            lazy: () =>
              import('@/features/app/segments-page').then((module) => ({
                Component: module.SegmentsPage,
              })),
          },
          {
            path: 'settings',
            lazy: () =>
              import('@/features/app/settings-page').then((module) => ({
                Component: module.SettingsPage,
              })),
          },
        ],
      },
    ],
  },
  {
    path: '*',
    lazy: () =>
      import('@/components/layout/not-found-page').then((module) => ({
        Component: module.NotFoundPage,
      })),
  },
])
