export type AnalyticsEvent =
  | "order_now_click"
  | "menu_view"
  | "product_click"
  | "add_to_order"
  | "delivery_click"
  | "pickup_click"
  | "phone_click"
  | "whatsapp_click"
  | "directions_click"
  | "promotion_click"
  | "combo_click";

type EventPayload = Record<string, string | number | boolean | undefined>;

/**
 * Single funnel through which every conversion event passes.
 * No-ops today; point this at GA4 / Meta Pixel / etc. once an
 * analytics provider is actually connected — no IDs are assumed.
 */
export function track(event: AnalyticsEvent, payload?: EventPayload): void {
  if (typeof window === "undefined") return;

  const win = window as typeof window & {
    dataLayer?: Record<string, unknown>[];
  };

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event, ...payload });
  }

  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug(`[analytics] ${event}`, payload ?? {});
  }
}
