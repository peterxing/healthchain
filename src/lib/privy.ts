// Privy App ID is a public client identifier — safe to expose in the browser.
const raw = (import.meta.env.VITE_PRIVY_APP_ID || '').trim();

// Privy app IDs are cuids with cm_ prefix (~25 chars total).
const isValidPrivyId = (id: string) => /^cm_[a-z0-9]{20,40}$/.test(id);

export const PRIVY_APP_ID = isValidPrivyId(raw) ? raw : '';
export const privyConfigured = !!PRIVY_APP_ID;

if (raw && !PRIVY_APP_ID) {
  // eslint-disable-next-line no-console
  console.warn(
    '[Privy] VITE_PRIVY_APP_ID is set but does not look like a valid Privy app ID. ' +
      'Running in guest mode. Get a real App ID at https://dashboard.privy.io.',
  );
}
