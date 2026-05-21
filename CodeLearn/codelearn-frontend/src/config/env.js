/**
 * Environment configuration.
 * Vite exposes variables prefixed with VITE_ (see .env.example).
 */
const env = import.meta.env;

export const API_URL = env.VITE_API_URL || 'http://localhost:5000/api';
export const SIGNALR_URL = env.VITE_SIGNALR_URL || 'http://localhost:5000/hubs';
export const APP_NAME = env.VITE_APP_NAME || 'CodeLearn';
export const DEFAULT_LANGUAGE = env.VITE_DEFAULT_LANGUAGE || 'en';

export const IS_DEV = env.DEV;
export const IS_PROD = env.PROD;
