type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(eventName: string, parameters: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    ...parameters,
  };

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
      return;
    }
  } catch {
    // no-op
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", eventName, parameters);
  }
}
