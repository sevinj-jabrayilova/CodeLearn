export const PROGRAMMING_LANGUAGES = [
  { id: 'csharp', label: 'C#', icon: '🔷' },
  { id: 'javascript', label: 'JavaScript', icon: '🟨' },
  { id: 'python', label: 'Python', icon: '🐍' },
  { id: 'java', label: 'Java', icon: '☕' },
  { id: 'typescript', label: 'TypeScript', icon: '🔵' },
  { id: 'go', label: 'Go', icon: '🐹' },
];

export const LEARNING_MODES = {
  SOLO: 'solo',
  PARTNER: 'partner',
  GROUP: 'group',
};

export const LEARNING_MODE_OPTIONS = [
  {
    id: LEARNING_MODES.SOLO,
    label: 'Solo',
    description: 'Learn with an AI accountability bot',
    icon: '🤖',
  },
  {
    id: LEARNING_MODES.PARTNER,
    label: 'Partner',
    description: 'Pair up with one accountability partner',
    icon: '👥',
  },
  {
    id: LEARNING_MODES.GROUP,
    label: 'Group',
    description: 'Learn with a small group of 3–4 people',
    icon: '👨‍👩‍👧‍👦',
  },
];

export const THEMES = {
  DAWN: 'dawn',
  DAY: 'day',
  DUSK: 'dusk',
  MIDNIGHT: 'midnight',
};

export const THEME_MODES = {
  AUTO: 'auto',
  LIGHT: 'light',
  DARK: 'dark',
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'codelearn_auth_token',
  THEME_MODE: 'codelearn_theme_mode',
  USER_PREFERENCES: 'codelearn_user_preferences',
};

export const ASSESSMENT_QUESTION_COUNT = 5;
export const WEEKLY_QUIZ_QUESTION_COUNT = 5;
export const HINT_GEM_COST = 10;
export const QUIZ_TIME_LIMIT_SECONDS = 300;

export const SKILL_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
};
