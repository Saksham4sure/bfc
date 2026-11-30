import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import VisitorPopup from '../components/common/VisitorPopup'

export default function RootLayout() {
  const { pathname } = useLocation()

  // Smooth scroll to top on route transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F4] text-[#0F1E36] selection:bg-[#0F1E36] selection:text-[#FBF9F4]">
      <Navbar />
      <main key={pathname} className="grow animate-[pageFadeIn_0.3s_ease-out]">
        <Outlet />
      </main>
      <Footer />
      <VisitorPopup />
    </div>
  )
}
