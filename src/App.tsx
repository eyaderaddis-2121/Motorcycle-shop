import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { CartDrawer } from './components/Cart'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ToastProvider } from './components/Toast'
import { StoreProvider } from './lib/store'
import { Account } from './pages/Account'
import { CartPage } from './pages/CartPage'
import { Checkout } from './pages/Checkout'
import { ExperiencePage } from './pages/Experience'
import { GearDetail } from './pages/GearDetail'
import { GearList } from './pages/GearList'
import { Home } from './pages/Home'
import { ModelDetail } from './pages/ModelDetail'
import { Models } from './pages/Models'
import { NotFound } from './pages/NotFound'
import { OrderConfirmation } from './pages/OrderConfirmation'
import { Services } from './pages/Services'
import { Styleguide } from './pages/Styleguide'
import { TestRide } from './pages/TestRide'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 focus:outline-none"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="models" element={<Models />} />
          <Route path="models/:slug" element={<ModelDetail />} />
          <Route path="gear" element={<GearList />} />
          <Route path="gear/:slug" element={<GearDetail />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders/:id" element={<OrderConfirmation />} />
          <Route path="account" element={<Account />} />
          <Route path="services" element={<Services />} />
          <Route path="test-ride" element={<TestRide />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="styleguide" element={<Styleguide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <div className="flex min-h-svh flex-col">
              <Header />
              <Pages />
              <Footer />
            </div>
            <CartDrawer />
          </ToastProvider>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
