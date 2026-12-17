import { createElement, lazy, Suspense } from 'react'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import ApiState from '../components/common/ApiState.jsx'
import ScrollToTop from '../components/common/ScrollToTop.jsx'
import { DemoSessionProvider, useDemoSession } from '../context/DemoSessionContext.jsx'
import AboutPage from '../pages/public/AboutPage.jsx'
import HomePage from '../pages/public/HomePage.jsx'
import HowItWorksPage from '../pages/public/HowItWorksPage.jsx'
import ServicesPage from '../pages/public/ServicesPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

const DemoProviders = lazy(() => import('../context/DemoProviders.jsx'))

const UserDashboardLayout = lazy(
  () => import('../components/user-dashboard/UserDashboardLayout.jsx'),
)
const UserDashboardPage = lazy(
  () => import('../pages/user/UserDashboardPage.jsx'),
)
const UserServicesPage = lazy(() => import('../pages/user/UserServicesPage.jsx'))
const CreateRequestPage = lazy(
  () => import('../pages/user/CreateRequestPage.jsx'),
)
const UserRequestsPage = lazy(() => import('../pages/user/UserRequestsPage.jsx'))
const UserRequestDetailPage = lazy(
  () => import('../pages/user/UserRequestDetailPage.jsx'),
)
const UserNotificationsPage = lazy(
  () => import('../pages/user/UserNotificationsPage.jsx'),
)
const UserProfilePage = lazy(() => import('../pages/user/UserProfilePage.jsx'))

const VolunteerDashboardLayout = lazy(
  () => import('../components/volunteer-dashboard/VolunteerDashboardLayout.jsx'),
)
const VolunteerDashboardPage = lazy(
  () => import('../pages/volunteer/VolunteerDashboardPage.jsx'),
)
const VolunteerRequestsPage = lazy(
  () => import('../pages/volunteer/VolunteerRequestsPage.jsx'),
)
const VolunteerRequestDetailPage = lazy(
  () => import('../pages/volunteer/VolunteerRequestDetailPage.jsx'),
)
const VolunteerTasksPage = lazy(
  () => import('../pages/volunteer/VolunteerTasksPage.jsx'),
)
const VolunteerTaskDetailPage = lazy(
  () => import('../pages/volunteer/VolunteerTaskDetailPage.jsx'),
)
const VolunteerNotificationsPage = lazy(
  () => import('../pages/volunteer/VolunteerNotificationsPage.jsx'),
)
const VolunteerProfilePage = lazy(
  () => import('../pages/volunteer/VolunteerProfilePage.jsx'),
)

const AdminDashboardLayout = lazy(
  () => import('../components/admin-dashboard/AdminDashboardLayout.jsx'),
)
const AdminDashboardPage = lazy(
  () => import('../pages/admin/AdminDashboardPage.jsx'),
)
const AdminUsersPage = lazy(() => import('../pages/admin/AdminUsersPage.jsx'))
const AdminUserDetailPage = lazy(
  () => import('../pages/admin/AdminUserDetailPage.jsx'),
)
const AdminVolunteersPage = lazy(
  () => import('../pages/admin/AdminVolunteersPage.jsx'),
)
const AdminVolunteerDetailPage = lazy(
  () => import('../pages/admin/AdminVolunteerDetailPage.jsx'),
)
const AdminRequestsPage = lazy(
  () => import('../pages/admin/AdminRequestsPage.jsx'),
)
const AdminRequestDetailPage = lazy(
  () => import('../pages/admin/AdminRequestDetailPage.jsx'),
)
const AdminReportsPage = lazy(
  () => import('../pages/admin/AdminReportsPage.jsx'),
)
const AdminActivityPage = lazy(
  () => import('../pages/admin/AdminActivityPage.jsx'),
)
const AdminProfilePage = lazy(
  () => import('../pages/admin/AdminProfilePage.jsx'),
)
const AdminServicesPage = lazy(
  () => import('../pages/admin/AdminServicesPage.jsx'),
)
const AdminReviewsPage = lazy(
  () => import('../pages/admin/AdminReviewsPage.jsx'),
)
const AdminNotificationsPage = lazy(
  () => import('../pages/admin/AdminNotificationsPage.jsx'),
)

const ContactPage = lazy(() => import('../pages/public/ContactPage.jsx'))
const ServiceDetailPage = lazy(
  () => import('../pages/public/ServiceDetailPage.jsx'),
)
const AdminLoginPage = lazy(() => import('../pages/auth/AdminLoginPage.jsx'))
const ForgotPasswordPage = lazy(
  () => import('../pages/auth/ForgotPasswordPage.jsx'),
)
const LoginPage = lazy(() => import('../pages/auth/LoginPage.jsx'))
const RegistrationRolePage = lazy(
  () => import('../pages/auth/RegistrationRolePage.jsx'),
)
const UserRegistrationPage = lazy(
  () => import('../pages/auth/UserRegistrationPage.jsx'),
)
const VolunteerRegistrationPage = lazy(
  () => import('../pages/auth/VolunteerRegistrationPage.jsx'),
)

function AsyncPage({ component, label }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <LoadingSpinner label={label} size="lg" />
        </div>
      }
    >
      {createElement(component)}
    </Suspense>
  )
}

function LegacyRegistrationRedirect() {
  const [searchParams] = useSearchParams()
  const role = searchParams.get('role')
  const destination =
    role === 'volunteer'
      ? '/register/volunteer'
      : role === 'user'
        ? '/register/user'
        : '/register'

  return <Navigate replace to={destination} />
}

function RequireRole({ role, loginTo, children }) {
  const { role: currentRole, loading, error, refreshSession } = useDemoSession()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <LoadingSpinner label="Checking your CareBridge session" size="lg" />
      </div>
    )
  }
  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <ApiState error={error} onRetry={refreshSession} />
      </div>
    )
  }
  if (currentRole !== role) {
    return <Navigate replace state={{ from: location.pathname }} to={loginTo} />
  }
  return children
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <DemoSessionProvider>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center">
              <LoadingSpinner label="Checking your CareBridge session" size="lg" />
            </div>
          }
        >
          <DemoProviders>
            <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route
            path="services/:slug"
            element={
              <AsyncPage
                component={ServiceDetailPage}
                label="Loading service details"
              />
            }
          />
          <Route path="how-it-works" element={<HowItWorksPage />} />
          <Route
            path="contact"
            element={<AsyncPage component={ContactPage} label="Loading contact page" />}
          />
          <Route
            path="login"
            element={<AsyncPage component={LoginPage} label="Loading login page" />}
          />
          <Route
            path="register"
            element={<AsyncPage component={RegistrationRolePage} label="Loading registration options" />}
          />
          <Route
            path="register/user"
            element={<AsyncPage component={UserRegistrationPage} label="Loading user registration" />}
          />
          <Route
            path="register/volunteer"
            element={<AsyncPage component={VolunteerRegistrationPage} label="Loading volunteer registration" />}
          />
          <Route
            path="forgot-password"
            element={<AsyncPage component={ForgotPasswordPage} label="Loading password recovery" />}
          />
          <Route
            path="admin/login"
            element={<AsyncPage component={AdminLoginPage} label="Loading admin login" />}
          />
          <Route
            path="auth/login"
            element={<Navigate replace to="/login" />}
          />
          <Route
            path="auth/request-help"
            element={<Navigate replace to="/register/user" />}
          />
          <Route
            path="auth/register"
            element={<LegacyRegistrationRedirect />}
          />
          <Route
            path="auth/*"
            element={<NotFoundPage />}
          />
          <Route
            path="user"
            element={
              <RequireRole role="user" loginTo="/login?role=user">
                <AsyncPage
                  component={UserDashboardLayout}
                  label="Loading user dashboard"
                />
              </RequireRole>
            }
          >
            <Route index element={<Navigate replace to="/user/dashboard" />} />
            <Route
              path="request/new"
              element={<Navigate replace to="/user/requests/new" />}
            />
            <Route
              path="dashboard"
              element={
                <AsyncPage
                  component={UserDashboardPage}
                  label="Loading dashboard overview"
                />
              }
            />
            <Route
              path="services"
              element={
                <AsyncPage
                  component={UserServicesPage}
                  label="Loading assistance categories"
                />
              }
            />
            <Route
              path="requests"
              element={
                <AsyncPage
                  component={UserRequestsPage}
                  label="Loading your requests"
                />
              }
            />
            <Route
              path="requests/new"
              element={
                <AsyncPage
                  component={CreateRequestPage}
                  label="Loading request form"
                />
              }
            />
            <Route
              path="requests/:requestId"
              element={
                <AsyncPage
                  component={UserRequestDetailPage}
                  label="Loading request details"
                />
              }
            />
            <Route
              path="notifications"
              element={
                <AsyncPage
                  component={UserNotificationsPage}
                  label="Loading notifications"
                />
              }
            />
            <Route
              path="profile"
              element={
                <AsyncPage
                  component={UserProfilePage}
                  label="Loading profile"
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route
            path="volunteer"
            element={
              <RequireRole role="volunteer" loginTo="/login?role=volunteer">
                <AsyncPage
                  component={VolunteerDashboardLayout}
                  label="Loading volunteer dashboard"
                />
              </RequireRole>
            }
          >
            <Route
              index
              element={<Navigate replace to="/volunteer/dashboard" />}
            />
            <Route
              path="dashboard"
              element={
                <AsyncPage
                  component={VolunteerDashboardPage}
                  label="Loading dashboard overview"
                />
              }
            />
            <Route
              path="requests"
              element={
                <AsyncPage
                  component={VolunteerRequestsPage}
                  label="Loading available requests"
                />
              }
            />
            <Route
              path="requests/:id"
              element={
                <AsyncPage
                  component={VolunteerRequestDetailPage}
                  label="Loading request details"
                />
              }
            />
            <Route
              path="my-tasks"
              element={
                <AsyncPage
                  component={VolunteerTasksPage}
                  label="Loading your tasks"
                />
              }
            />
            <Route
              path="my-tasks/:id"
              element={
                <AsyncPage
                  component={VolunteerTaskDetailPage}
                  label="Loading task details"
                />
              }
            />
            <Route
              path="notifications"
              element={
                <AsyncPage
                  component={VolunteerNotificationsPage}
                  label="Loading notifications"
                />
              }
            />
            <Route
              path="profile"
              element={
                <AsyncPage
                  component={VolunteerProfilePage}
                  label="Loading volunteer profile"
                />
              }
            />
            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Route>
          <Route
            path="admin"
            element={
              <RequireRole role="admin" loginTo="/admin/login">
                <AsyncPage
                  component={AdminDashboardLayout}
                  label="Loading admin dashboard"
                />
              </RequireRole>
            }
          >
            <Route index element={<Navigate replace to="/admin/dashboard" />} />
            <Route
              path="dashboard"
              element={
                <AsyncPage
                  component={AdminDashboardPage}
                  label="Loading platform overview"
                />
              }
            />
            <Route
              path="users"
              element={
                <AsyncPage component={AdminUsersPage} label="Loading users" />
              }
            />
            <Route
              path="users/:id"
              element={
                <AsyncPage
                  component={AdminUserDetailPage}
                  label="Loading user details"
                />
              }
            />
            <Route
              path="volunteers"
              element={
                <AsyncPage
                  component={AdminVolunteersPage}
                  label="Loading volunteers"
                />
              }
            />
            <Route
              path="volunteers/:id"
              element={
                <AsyncPage
                  component={AdminVolunteerDetailPage}
                  label="Loading volunteer details"
                />
              }
            />
            <Route
              path="requests"
              element={
                <AsyncPage
                  component={AdminRequestsPage}
                  label="Loading assistance requests"
                />
              }
            />
            <Route
              path="requests/:id"
              element={
                <AsyncPage
                  component={AdminRequestDetailPage}
                  label="Loading request details"
                />
              }
            />
            <Route
              path="services"
              element={
                <AsyncPage
                  component={AdminServicesPage}
                  label="Loading services"
                />
              }
            />
            <Route
              path="reviews"
              element={
                <AsyncPage
                  component={AdminReviewsPage}
                  label="Loading reviews"
                />
              }
            />
            <Route
              path="notifications"
              element={
                <AsyncPage
                  component={AdminNotificationsPage}
                  label="Loading notifications"
                />
              }
            />
            <Route
              path="reports"
              element={
                <AsyncPage
                  component={AdminReportsPage}
                  label="Loading reports"
                />
              }
            />
            <Route
              path="activity"
              element={
                <AsyncPage
                  component={AdminActivityPage}
                  label="Loading activity logs"
                />
              }
            />
            <Route
              path="profile"
              element={
                <AsyncPage
                  component={AdminProfilePage}
                  label="Loading admin profile"
                />
              }
            />
            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
          </DemoProviders>
        </Suspense>
      </DemoSessionProvider>
    </BrowserRouter>
  )
}

export default AppRoutes
