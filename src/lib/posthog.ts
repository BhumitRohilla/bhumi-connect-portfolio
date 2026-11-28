// PostHog is loaded lazily after the page is idle so it stays out of the critical bundle.
// Events captured before it loads are queued and flushed once it's ready.
import type { PostHog } from "posthog-js";

const POSTHOG_KEY = "phc_LdmvlBW59Q71jhR1eleVec67FubPb8vrm4eg6jutn7p";
const POSTHOG_HOST = "https://us.i.posthog.com";

let client: PostHog | null = null;
const queue: [string, Record<string, unknown> | undefined][] = [];

export const initPostHog = () => {
  if (typeof window === "undefined") return;
  const load = () =>
    import("posthog-js").then(({ default: posthog }) => {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: "identified_only",
        // Page views are sent by PostHogPageView on every route change.
        capture_pageview: false,
        capture_pageleave: true,
      });
      client = posthog;
      queue.splice(0).forEach(([name, props]) => posthog.capture(name, props));
    });
  // Load on the first interaction, or after a few seconds for visitors who only read.
  let started = false;
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  const start = () => {
    if (started) return;
    started = true;
    events.forEach((e) => window.removeEventListener(e, start));
    void load();
  };
  events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
  setTimeout(start, 6000);
};

export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  if (client) client.capture(eventName, properties);
  else queue.push([eventName, properties]);
};

export const trackResumeDownload = (source: string) =>
  trackEvent("resume_downloaded", { source, timestamp: new Date().toISOString() });

export const trackSocialClick = (platform: string, source: string) =>
  trackEvent("social_link_clicked", { platform, source, timestamp: new Date().toISOString() });

export const trackPageSection = (section: string) =>
  trackEvent("section_viewed", { section, timestamp: new Date().toISOString() });
