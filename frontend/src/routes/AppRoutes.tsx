import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Layout } from '@/components/layout/Layout'
import { PageTransition } from '@/components/layout/PageTransition'
import { Skeleton } from '@/components/common'

const Landing = lazy(() => import('@/pages/Landing').then((m) => ({ default: m.Landing })))
const ExploreMarkets = lazy(() => import('@/pages/ExploreMarkets').then((m) => ({ default: m.ExploreMarkets })))
const MarketDetails = lazy(() => import('@/pages/MarketDetails').then((m) => ({ default: m.MarketDetails })))
const Portfolio = lazy(() => import('@/pages/Portfolio').then((m) => ({ default: m.Portfolio })))
const CreateMarket = lazy(() => import('@/pages/CreateMarket').then((m) => ({ default: m.CreateMarket })))
const Leaderboard = lazy(() => import('@/pages/Leaderboard').then((m) => ({ default: m.Leaderboard })))
const Settings = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.Settings })))
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

function RouteFallback() {
  return (
    <div className="container" style={{ paddingTop: 'var(--space-8)' }}>
      <Skeleton height={300} />
    </div>
  )
}

export function AppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><Landing /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/explore"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><ExploreMarkets /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/market/:id"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><MarketDetails /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/portfolio"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><Portfolio /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/create"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><CreateMarket /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/leaderboard"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><Leaderboard /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="/settings"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><Settings /></PageTransition>
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <PageTransition><NotFound /></PageTransition>
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}
