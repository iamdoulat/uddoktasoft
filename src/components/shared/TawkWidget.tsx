"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: {
      customStyle?: {
        visibility?: {
          desktop?: {
            position?: "br" | "bl" | "tr" | "tl";
            xOffset?: number;
            yOffset?: number;
          };
          mobile?: {
            position?: "br" | "bl" | "tr" | "tl";
            xOffset?: number;
            yOffset?: number;
          };
        };
      };
      onLoad?: () => void;
      showWidget?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

const TAWK_ID_PATTERN = /^[a-zA-Z0-9_-]{6,64}$/;

/**
 * Loads the official Tawk.to chat widget in the bottom-right corner
 * using NEXT_PUBLIC_TAWK_PROPERTY_ID and NEXT_PUBLIC_TAWK_WIDGET_ID.
 */
export function TawkWidget({
  propertyId,
  widgetId,
}: {
  propertyId?: string;
  widgetId?: string;
}) {
  const cleanPropertyId =
    (propertyId ?? process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID ?? "").trim();
  const cleanWidgetId =
    (widgetId ?? process.env.NEXT_PUBLIC_TAWK_WIDGET_ID ?? "").trim();
  const isConfigured =
    TAWK_ID_PATTERN.test(cleanPropertyId) && TAWK_ID_PATTERN.test(cleanWidgetId);

  useEffect(() => {
    if (!isConfigured) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    window.Tawk_API.customStyle = {
      visibility: {
        desktop: {
          position: "br",
          xOffset: 20,
          yOffset: 20,
        },
        mobile: {
          position: "br",
          xOffset: 16,
          yOffset: 16,
        },
      },
    };

    window.Tawk_API.onLoad = () => {
      window.Tawk_API?.showWidget?.();
    };

    const existing = document.getElementById("tawkto-embed-script");
    if (existing) {
      window.Tawk_API?.showWidget?.();
      return;
    }

    const script = document.createElement("script");
    script.id = "tawkto-embed-script";
    script.async = true;
    script.src = `https://embed.tawk.to/${encodeURIComponent(cleanPropertyId)}/${encodeURIComponent(cleanWidgetId)}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.body.appendChild(script);
  }, [cleanPropertyId, cleanWidgetId, isConfigured]);

  return null;
}
