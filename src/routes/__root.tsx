import { useEffect, useState } from 'react'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import Navbar from '../components/layout/Navbar'
import Footer from '#/components/layout/Footer'

function RootComponent() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Navbar isLoading={isLoading} />
      <Outlet />
      <Footer />
    </>
  )
}

export const Route = createRootRoute({
  component: RootComponent,
})
