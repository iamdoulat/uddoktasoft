"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
} from "react";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  mounted: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): ThemeMode {
  return "dark";
}

const emptySubscribe = () => () => {};

async function clearBrowserCachesOnThemeChange(): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    if ("caches" in window) {
      const cacheKeys = await window.caches.keys();
      await Promise.all(cacheKeys.map((key) => window.caches.delete(key)));
    }
  } catch {
    // Ignore Cache Storage access restrictions
  }

  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister()));
    }
  } catch {
    // Ignore Service Worker access restrictions
  }

  try {
    const savedTheme = window.localStorage.getItem("uddokta-theme");
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key !== "uddokta-theme") {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    if (savedTheme) {
      window.localStorage.setItem("uddokta-theme", savedTheme);
    }
    window.sessionStorage.clear();
  } catch {
    // Ignore Web Storage access restrictions
  }

  try {
    const stylesheets = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href]')
    );
    await Promise.all(
      stylesheets
        .filter((link) => link.href.startsWith(window.location.origin))
        .map((link) => fetch(link.href, { cache: "reload" }))
    );
  } catch {
    // Ignore stylesheet revalidation errors
  }
}

function applyStoredTheme() {
  if (typeof document === "undefined") return;
  try {
    const stored = window.localStorage.getItem("uddokta-theme") as ThemeMode | null;
    const initial: ThemeMode = stored === "light" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", initial === "dark");
  } catch {
    document.documentElement.classList.add("dark");
  }
}

if (typeof window !== "undefined") {
  applyStoredTheme();
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawTheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const theme: ThemeMode = mounted ? rawTheme : "dark";

  useIsomorphicLayoutEffect(() => {
    applyStoredTheme();
    listeners.forEach((l) => l());
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("uddokta-theme", next);
    } catch {
      // Ignore storage write errors
    }
    listeners.forEach((l) => l());
    void clearBrowserCachesOnThemeChange();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getSnapshot();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
