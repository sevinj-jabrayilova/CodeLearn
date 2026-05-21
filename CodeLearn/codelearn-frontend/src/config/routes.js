export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',

  ONBOARDING_LANGUAGE: '/onboarding/language',
  ONBOARDING_ASSESSMENT: '/onboarding/assessment',
  ONBOARDING_MODE: '/onboarding/mode',
  ONBOARDING_MATCH: '/onboarding/match',

  DASHBOARD: '/dashboard',
  TASK: '/task/:taskId?',
  PARTNER: '/partner',
  GROUP: '/group',
  QUIZ: '/quiz',
  MINI_PROJECT: '/mini-project',
  LEADERBOARD: '/leaderboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',

  ADMIN: '/admin',
  ADMIN_ROADMAPS: '/admin/roadmaps',
  ADMIN_USERS: '/admin/users',
  ADMIN_STATS: '/admin/stats',

  NOT_FOUND: '*',
};

export const PUBLIC_ROUTES = [
  ROUTES.HOME,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
];

export const ONBOARDING_ROUTES = [
  ROUTES.ONBOARDING_LANGUAGE,
  ROUTES.ONBOARDING_ASSESSMENT,
  ROUTES.ONBOARDING_MODE,
  ROUTES.ONBOARDING_MATCH,
];

export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.TASK,
  ROUTES.PARTNER,
  ROUTES.GROUP,
  ROUTES.QUIZ,
  ROUTES.MINI_PROJECT,
  ROUTES.LEADERBOARD,
  ROUTES.PROFILE,
  ROUTES.SETTINGS,
];
