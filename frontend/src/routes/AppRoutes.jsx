import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import AdminPlaceholderPage from '../pages/admin/AdminPlaceholderPage.jsx'
import AuthPlaceholderPage from '../pages/auth/AuthPlaceholderPage.jsx'
import HomePage from '../pages/public/HomePage.jsx'
import UserPlaceholderPage from '../pages/user/UserPlaceholderPage.jsx'
import VolunteerPlaceholderPage from '../pages/volunteer/VolunteerPlaceholderPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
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
