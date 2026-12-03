import {FUREVER_APP_ID, getOwebAppUrl} from '@/lib/oweb/constants';

export type RedeemLaunchTokenResult = {
  accessToken: string;
  refreshToken: string | null;
  orgId: string;
  userId: string;
};

type RedeemApiResponse = {
  access_token?: string;
  refresh_token?: string | null;
  org_id?: string;
  user_id?: string;
  error?: string;
};

/** Redeem via OWeb control plane (no service role on the satellite). */
export async function redeemEcosystemLaunchToken(
  launchToken: string,
): Promise<RedeemLaunchTokenResult> {
  const trimmed = launchToken.trim();
  if (!trimmed) {
    throw new Error('missing_launch_token');
  }

  const res = await fetch(
    `${getOwebAppUrl()}/api/v1/ecosystem/redeem-launch-token`,
    {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({launch_token: trimmed, app_id: FUREVER_APP_ID}),
      cache: 'no-store',
    },
  );

  const payload = (await res.json()) as RedeemApiResponse;
  if (!res.ok) {
    throw new Error(payload.error || 'invalid_launch_token');
  }
  if (
    !payload.access_token ||
    !payload.org_id ||
    !payload.user_id
  ) {
    throw new Error('invalid_launch_token');
  }

  return {
    accessToken: payload.access_token,
    refreshToken: payload.refresh_token ?? null,
    orgId: payload.org_id,
    userId: payload.user_id,
  };
}

export function isSsoRedeemConfigured(): boolean {
  return Boolean(getOwebAppUrl() && FUREVER_APP_ID);
}