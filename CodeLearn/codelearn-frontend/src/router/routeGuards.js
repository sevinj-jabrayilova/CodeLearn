/**
 * Route guard helpers — used by ProtectedRoute and redirects.
 */

export function isAdmin(user) {
  return user?.role === 'admin' || user?.isAdmin === true;
}

export function hasCompletedOnboarding(user) {
  return user?.onboardingComplete === true;
}

export function getPostLoginRedirect(user) {
  if (!hasCompletedOnboarding(user)) {
    return '/onboarding/language';
  }
  return '/dashboard';
}
