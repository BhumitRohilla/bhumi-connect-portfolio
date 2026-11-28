import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/posthog";

export const PostHogPageView = () => {
  const location = useLocation();

  useEffect(() => {
    trackEvent("$pageview", {
      $current_url: window.location.href,
      path: location.pathname,
    });
  }, [location]);

  return null;
};
