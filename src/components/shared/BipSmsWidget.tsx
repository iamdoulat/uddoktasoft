"use client";

import { useEffect } from "react";

type ChatWidgetMethod =
  | "open"
  | "close"
  | "toggle"
  | "hide"
  | "show"
  | "setUser"
  | "setAttributes"
  | "consent"
  | "on"
  | "off"
  | "shutdown"
  | "getUnreadCount"
  | "isOpen"
  | "isReady"
  | "hasConversation"
  | "setLocale"
  | "prefill"
  | "sendMessage"
  | "trackEvent"
  | "reset";

interface ChatWidgetApi {
  key?: string;
  q?: Array<[ChatWidgetMethod, unknown[]]>;
  [key: string]: unknown;
}

declare global {
  interface Window {
    ChatWidget?: ChatWidgetApi;
  }
}

const CHAT_WIDGET_METHODS: ChatWidgetMethod[] = [
  "open",
  "close",
  "toggle",
  "hide",
  "show",
  "setUser",
  "setAttributes",
  "consent",
  "on",
  "off",
  "shutdown",
  "getUnreadCount",
  "isOpen",
  "isReady",
  "hasConversation",
  "setLocale",
  "prefill",
  "sendMessage",
  "trackEvent",
  "reset",
];

const BIPSMS_KEY_PATTERN = /^[a-zA-Z0-9_-]{8,128}$/;

/**
 * Loads the BipSMS Chat Widget (https://my.bipsms.com/widget.js)
 * using NEXT_PUBLIC_BIPSMS_WIDGET_KEY from the environment.
 */
export function BipSmsWidget({ widgetKey }: { widgetKey?: string }) {
  const cleanKey = (
    widgetKey ??
    process.env.NEXT_PUBLIC_BIPSMS_WIDGET_KEY ??
    ""
  ).trim();
  const isConfigured = BIPSMS_KEY_PATTERN.test(cleanKey);

  useEffect(() => {
    if (!isConfigured) return;

    const existing = document.getElementById("bipsms-chat-widget-script");
    if (existing) {
      return;
    }

    const c: ChatWidgetApi = (window.ChatWidget = window.ChatWidget || {});
    c.key = cleanKey;
    c.q = c.q || [];

    CHAT_WIDGET_METHODS.forEach((m) => {
      if (typeof c[m] !== "function") {
        c[m] = (...args: unknown[]) => {
          c.q?.push([m, args]);
        };
      }
    });

    const script = document.createElement("script");
    script.id = "bipsms-chat-widget-script";
    script.async = true;
    script.src = "https://my.bipsms.com/widget.js";
    script.setAttribute("data-key", cleanKey);
    document.body.appendChild(script);
  }, [cleanKey, isConfigured]);

  return null;
}
