"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const STORAGE_KEY = "cookie-consent";
const OPEN_EVENT = "cookie-consent:open";

type Choice = "granted" | "denied";

function setGaDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
}

function clearGaCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [
    undefined,
    host,
    `.${host}`,
    parts.length > 2 ? `.${parts.slice(-2).join(".")}` : undefined,
  ];
  const names = document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((n) => n === "_ga" || n === "_gid" || n.startsWith("_ga_"));
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}

export default function CookieConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (stored === "granted" || stored === "denied") {
      setChoice(stored);
      if (stored === "denied") setGaDisabled(true);
    } else {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!GA_ID) return null;

  const decide = (value: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setChoice(value);
    setOpen(false);
    if (value === "denied") {
      setGaDisabled(true);
      clearGaCookies();
    } else {
      setGaDisabled(false);
    }
  };

  return (
    <>
      {choice === "granted" && (
        <>
          <Script
            id="ga-src"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {open && (
        <section
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-[99999] rounded-lg border border-border bg-background p-5 text-foreground shadow-lg sm:right-auto sm:max-w-md"
        >
          <p className="text-sm font-medium">Analytics cookies</p>
          <p className="mt-2 text-sm text-muted-foreground">
            I would like to use Google Analytics to understand how this site is
            used. It sets cookies only if you accept. Declining changes nothing
            about how the site works. See the{" "}
            <Link href="/cookies" className="underline underline-offset-4">
              cookie policy
            </Link>{" "}
            and the{" "}
            <Link href="/privacy" className="underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <Button size="sm" variant="outline" onClick={() => decide("denied")}>
              Decline
            </Button>
            <Button size="sm" onClick={() => decide("granted")}>
              Accept
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
