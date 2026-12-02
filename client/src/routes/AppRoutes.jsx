import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import AdminLayout from '../layouts/AdminLayout'
import { useAuth } from '../context/AuthContext'

// Public Pages
import HomePage from '../pages/public/HomePage'
import AboutPage from '../pages/public/AboutPage'
import AcademicsPage from '../pages/public/AcademicsPage'
import AcademicProgramDetailPage from '../pages/public/AcademicProgramDetailPage'
import AdmissionsPage from '../pages/public/AdmissionsPage'
import NoticesPage from '../pages/public/NoticesPage'
import GalleryPage from '../pages/public/GalleryPage'
import ContactPage from '../pages/public/ContactPage'
import NotFoundPage from '../pages/public/NotFoundPage'

// Admin Pages
import AdminLoginPage from '../pages/admin/AdminLoginPage'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage'
import ManageNavbarPage from '../pages/admin/ManageNavbarPage'
import ManageSettingsPage from '../pages/admin/ManageSettingsPage'
import ManagePopupPage from '../pages/admin/ManagePopupPage'

// Custom Page CMS Editors
import EditHomePage from '../pages/admin/pages/EditHomePage'
import EditAboutPage from '../pages/admin/pages/EditAboutPage'
import EditAcademicsPage from '../pages/admin/pages/EditAcademicsPage'
import EditAdmissionsPage from '../pages/admin/pages/EditAdmissionsPage'
import EditNoticesPage from '../pages/admin/pages/EditNoticesPage'
import EditGalleryPage from '../pages/admin/pages/EditGalleryPage'
import EditFacultyPage from '../pages/admin/pages/EditFacultyPage'
import EditContactPage from '../pages/admin/pages/EditContactPage'

function RequireAdminAuth({ children }) {
  const { isAuthenticated, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center text-xs font-mono">
        Verifying admin session...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return children
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Facing Pages */}
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="academics" element={<AcademicsPage />} />
        <Route path="academics/:slug" element={<AcademicProgramDetailPage />} />
        <Route path="academics/:slug/:subSlug" element={<AcademicProgramDetailPage />} />
        <Route path="admissions" element={<AdmissionsPage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="events" element={<NoticesPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>

      {/* Admin Authentication */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Admin Panel (Custom Page CMS Portal) */}
      <Route
        path="/admin"
        element={
          <RequireAdminAuth>
            <AdminLayout />
          </RequireAdminAuth>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />

        {/* Page-by-Page Custom CMS Routes */}
        <Route path="pages/home" element={<EditHomePage />} />
        <Route path="pages/about" element={<EditAboutPage />} />
        <Route path="pages/academics" element={<EditAcademicsPage />} />
        <Route path="pages/admissions" element={<EditAdmissionsPage />} />
        <Route path="pages/notices" element={<EditNoticesPage />} />
        <Route path="pages/gallery" element={<EditGalleryPage />} />
        <Route path="pages/faculty" element={<EditFacultyPage />} />
        <Route path="pages/contact" element={<EditContactPage />} />

        {/* Site-wide Configuration */}
        <Route path="popup" element={<ManagePopupPage />} />
        <Route path="navbar" element={<ManageNavbarPage />} />
        <Route path="settings" element={<ManageSettingsPage />} />

        {/* Backward-compatible redirects */}
        <Route path="sliders" element={<Navigate to="/admin/pages/home?section=sliders" replace />} />
        <Route path="notices" element={<Navigate to="/admin/pages/notices?section=notices" replace />} />
        <Route path="events" element={<Navigate to="/admin/pages/notices?section=events" replace />} />
        <Route path="gallery" element={<Navigate to="/admin/pages/gallery" replace />} />
        <Route path="faculty" element={<Navigate to="/admin/pages/faculty" replace />} />
        <Route path="inquiries" element={<Navigate to="/admin/pages/contact?section=inquiries" replace />} />
      </Route>

      {/* Fallback 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
