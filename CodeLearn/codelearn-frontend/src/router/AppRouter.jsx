import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import AdminRoute from '../components/auth/AdminRoute';

import MarketingLayout from '../components/layout/MarketingLayout';
import AuthLayout from '../components/layout/AuthLayout';
import AppLayout from '../components/layout/AppLayout';
import AdminLayout from '../components/layout/AdminLayout';

import LandingPage from '../pages/marketing/LandingPage/LandingPage';
import LoginPage from '../pages/auth/LoginPage/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage/RegisterPage';

import OnboardingLanguagePage from '../pages/onboarding/OnboardingLanguagePage/OnboardingLanguagePage';
import OnboardingAssessmentPage from '../pages/onboarding/OnboardingAssessmentPage/OnboardingAssessmentPage';
import OnboardingModePage from '../pages/onboarding/OnboardingModePage/OnboardingModePage';
import OnboardingMatchPage from '../pages/onboarding/OnboardingMatchPage/OnboardingMatchPage';

import DashboardPage from '../pages/app/DashboardPage/DashboardPage';
import TaskPage from '../pages/app/TaskPage/TaskPage';
import PartnerPage from '../pages/app/PartnerPage/PartnerPage';
import GroupPage from '../pages/app/GroupPage/GroupPage';
import WeeklyQuizPage from '../pages/app/WeeklyQuizPage/WeeklyQuizPage';
import MiniProjectPage from '../pages/app/MiniProjectPage/MiniProjectPage';
import LeaderboardPage from '../pages/app/LeaderboardPage/LeaderboardPage';
import ProfilePage from '../pages/app/ProfilePage/ProfilePage';
import SettingsPage from '../pages/app/SettingsPage/SettingsPage';

import AdminDashboardPage from '../pages/admin/AdminDashboardPage/AdminDashboardPage';
import AdminRoadmapsPage from '../pages/admin/AdminRoadmapsPage/AdminRoadmapsPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage/AdminUsersPage';
import AdminStatsPage from '../pages/admin/AdminStatsPage/AdminStatsPage';

import NotFoundPage from '../pages/errors/NotFoundPage/NotFoundPage';

export default function AppRouter() {
  return (
    <Routes>
      {/* Public marketing */}
      <Route element={<MarketingLayout />}>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
      </Route>

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      </Route>

      {/* Onboarding — requires auth, skips onboarding check */}
      <Route
        element={
          <ProtectedRoute requireOnboarding={false}>
            <AuthLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.ONBOARDING_LANGUAGE} element={<OnboardingLanguagePage />} />
        <Route path={ROUTES.ONBOARDING_ASSESSMENT} element={<OnboardingAssessmentPage />} />
        <Route path={ROUTES.ONBOARDING_MODE} element={<OnboardingModePage />} />
        <Route path={ROUTES.ONBOARDING_MATCH} element={<OnboardingMatchPage />} />
      </Route>

      {/* Main app */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path="/task/:taskId?" element={<TaskPage />} />
        <Route path={ROUTES.PARTNER} element={<PartnerPage />} />
        <Route path={ROUTES.GROUP} element={<GroupPage />} />
        <Route path={ROUTES.QUIZ} element={<WeeklyQuizPage />} />
        <Route path={ROUTES.MINI_PROJECT} element={<MiniProjectPage />} />
        <Route path={ROUTES.LEADERBOARD} element={<LeaderboardPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
      </Route>

      {/* Admin */}
      <Route
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
        <Route path={ROUTES.ADMIN_ROADMAPS} element={<AdminRoadmapsPage />} />
        <Route path={ROUTES.ADMIN_USERS} element={<AdminUsersPage />} />
        <Route path={ROUTES.ADMIN_STATS} element={<AdminStatsPage />} />
      </Route>

      {/* Redirects */}
      <Route path="/dashboard" element={<Navigate to={ROUTES.DASHBOARD} replace />} />

      {/* 404 */}
      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
}
