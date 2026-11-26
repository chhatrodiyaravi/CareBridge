import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import AdminPlaceholderPage from '../pages/admin/AdminPlaceholderPage.jsx'
import AuthPlaceholderPage from '../pages/auth/AuthPlaceholderPage.jsx'
import AboutPage from '../pages/public/AboutPage.jsx'
import HomePage from '../pages/public/HomePage.jsx'
import HowItWorksPage from '../pages/public/HowItWorksPage.jsx'
import ServicesPage from '../pages/public/ServicesPage.jsx'
import UserPlaceholderPage from '../pages/user/UserPlaceholderPage.jsx'
import VolunteerPlaceholderPage from '../pages/volunteer/VolunteerPlaceholderPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

const ContactPage = lazy(() => import('../pages/public/ContactPage.jsx'))

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route
            path="contact"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-[50vh] items-center justify-center">
                    <LoadingSpinner label="Loading contact page" size="lg" />
                  </div>
                }
              >
                <ContactPage />
              </Suspense>
            }
          />
          <Route path="auth/*" element={<AuthPlaceholderPage />} />
          <Route path="user/*" element={<UserPlaceholderPage />} />
          <Route path="volunteer/*" element={<VolunteerPlaceholderPage />} />
          <Route path="admin/*" element={<AdminPlaceholderPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
