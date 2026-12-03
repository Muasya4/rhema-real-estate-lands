export class GoogleTagManagerConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GoogleTagManagerConfigurationError";
  }
}

export function getGoogleTagManagerId(): string | null {
  const containerId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  if (!containerId) {
    return null;
  }

  if (!/^GTM-[A-Z0-9]+$/.test(containerId)) {
    throw new GoogleTagManagerConfigurationError(
      "NEXT_PUBLIC_GTM_ID must be a valid Google Tag Manager container ID.",
    );
  }

  return containerId;
}
