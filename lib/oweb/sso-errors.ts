const MESSAGES: Record<string, string> = {
  missing_launch_token: 'This sign-in link is missing a token. Try again from OWeb.',
  invalid_launch_token: 'This sign-in link is invalid or expired. Sign in from Furever or OWeb.',
  launch_token_consumed: 'This sign-in link was already used. Open Furever from OWeb again.',
  launch_token_expired: 'This sign-in link expired. Open Furever from OWeb again.',
  launch_token_wrong_app: 'This token was issued for a different app.',
  app_mismatch: 'This token was issued for a different app.',
  token_consumed: 'This sign-in link was already used.',
  expired_token: 'This sign-in link expired.',
  unknown_app: 'Furever is not registered in the OWeb App Store yet.',
  sso_not_configured: 'Single sign-on is not configured on this deployment.',
};

export function formatSsoError(code: string): string {
  return MESSAGES[code] ?? MESSAGES.invalid_launch_token;
}