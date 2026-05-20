const raw = String(import.meta.env.VITE_PRIVY_APP_ID || '').trim();
const id = raw.replace(/['"]/g, '').trim();
export const PRIVY_APP_ID = id;
export const privyConfigured = !!id;
