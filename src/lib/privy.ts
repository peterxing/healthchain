// Privy App ID is a public client identifier — safe to expose in the browser.
const raw = String(import.meta.env.VITE_PRIVY_APP_ID || '').trim();

// Strip any accidental quotes, whitespace, or escape sequences from env var
const sanitized = raw.replace(/['"]/g, '').trim();

// Privy app IDs are cuids starting with cm (underscore optional), 20-40 lowercase alphanumeric chars
const isValidPrivyId = (id: string) => /^cm_?[a-z0-9]+$/i.test(id) && id.length >= 20 && id.length <= 40;

export const PRIVY_APP_ID = isValidPrivyId(sanitized) ? sanitized : '';
export const privyConfigured = !!PRIVY_APP_ID;

if (raw && !PRIVY_APP_ID) {
  console.warn(
    '[Privy] VITE_PRIVY_APP_ID is set ("' + raw + '") but does not look like a valid Privy app ID. ' +
      'Running in guest mode. Get a real App ID at https://dashboard.privy.io.',
  );
}
