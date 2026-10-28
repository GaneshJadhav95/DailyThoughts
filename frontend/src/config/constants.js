// Everything you might need to change to match your backend lives here
// (and in src/api/endpoints.js).

export const APP_NAME = 'Daily Thoughts';

export const USER_TOKEN_KEY = 'dt_user_token';
export const ADMIN_TOKEN_KEY = 'dt_admin_token';
export const ADMIN_INFO_KEY = 'dt_admin_info';
export const THEME_KEY = 'dt_theme';

// Field name your multer middleware expects for the profile picture file
export const PROFILE_PICTURE_FIELD = 'profilePicture';

export const MOODS = [
  { value: 'happy', label: 'Happy', emoji: '😊' },
  { value: 'neutral', label: 'Okay', emoji: '😐' },
  { value: 'sad', label: 'Sad', emoji: '😔' },
];

// "value" must match what your database / validator accepts
export const TASK_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
