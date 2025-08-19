export function logInfo(message, meta = {}) {
  // eslint-disable-next-line no-console
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`, meta);
}

export function logError(error, context = {}) {
  const message = typeof error === 'string' ? error : error?.message || 'Error';
  // eslint-disable-next-line no-console
  console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, {
    stack: error?.stack,
    ...context,
  });
}

export default { logInfo, logError };

