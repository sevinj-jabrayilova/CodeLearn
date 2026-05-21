const ERROR_MAP = {
  400: 'Something was wrong with your request. Please check your input.',
  401: 'Your session has expired. Please log in again.',
  403: 'You do not have permission to do that.',
  404: 'We could not find what you were looking for.',
  409: 'This action conflicts with existing data.',
  422: 'Please check your input and try again.',
  429: 'Too many requests. Please wait a moment and try again.',
  500: 'Something went wrong on our end. Please try again later.',
  503: 'The service is temporarily unavailable. Please try again later.',
};

const NETWORK_ERROR = 'Unable to connect. Please check your internet connection.';

/**
 * Convert an Axios error (or generic error) into a user-friendly message.
 */
export function getErrorMessage(error) {
  if (!error) return 'An unexpected error occurred.';

  if (error.code === 'ERR_NETWORK' || !error.response) {
    return NETWORK_ERROR;
  }

  const status = error.response?.status;
  const serverMessage =
    error.response?.data?.message ||
    error.response?.data?.title ||
    error.response?.data?.error;

  if (serverMessage && typeof serverMessage === 'string') {
    return serverMessage;
  }

  return ERROR_MAP[status] || ERROR_MAP[500];
}
