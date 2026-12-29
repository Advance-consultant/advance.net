import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { API_BASE_URL } from "../lib/apiConfig";

const ENDPOINT = `${API_BASE_URL.replace(
  /\/$/,
  "",
)}/api/public/analytics/view`;

const VISITOR_KEY = "moewr_public_visitor_id";

function createVisitorId() {
  if (window.crypto?.randomUUID) {
    return window.crypto
      .randomUUID()
      .replace(/-/g, "");
  }

  return `${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2)}_${Math.random()
    .toString(36)
    .slice(2)}`;
}

function getVisitorId() {
  try {
    let visitorId =
      localStorage.getItem(VISITOR_KEY);

    if (
      !visitorId ||
      visitorId.length < 16
    ) {
      visitorId = createVisitorId();

      localStorage.setItem(
        VISITOR_KEY,
        visitorId,
      );
    }

    return visitorId;
  } catch {
    return createVisitorId();
  }
}

export default function AnalyticsTracker() {
  const location = useLocation();
  const previousPath = useRef("");

  useEffect(() => {
    const path =
      location.pathname || "/";

    if (
      previousPath.current === path
    ) {
      return;
    }

    previousPath.current = path;

    const visitorId =
      getVisitorId();

    fetch(ENDPOINT, {
      method: "POST",

      credentials: "omit",

      keepalive: true,

      headers: {
        "Content-Type":
          "application/json",

        Accept:
          "application/json",
      },

      body: JSON.stringify({
        path,
        visitorId,
      }),
    }).catch(() => {
      /*
       * Analytics should never interrupt
       * the public website.
       */
    });
  }, [location.pathname]);

  return null;
}