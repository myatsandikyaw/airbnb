import { useEffect, useState } from 'react'
import { createRootRoute, Outlet, useRouterState } from '@tanstack/react-router'
import Navbar from '../components/layout/Navbar'
import Footer from '#/components/layout/Footer'
import { AuthModal } from '#/components/auth/AuthModal'

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isRoomDetail = pathname.startsWith('/rooms/')

  const [isLoading, setIsLoading] = useState(true)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Navbar
        isLoading={isRoomDetail ? false : isLoading}
        onOpenAuth={() => setAuthOpen(true)}
      />
      <Outlet />
      <Footer />

      <AuthModal
        open={authOpen}
        pendingListing={null}
        onClose={() => setAuthOpen(false)}
        onSuccessAuth={() => {
          setAuthOpen(false)
        }}
      />
    </>
  )
}

export const Route = createRootRoute({
  component: RootComponent,
})
