"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { QUOTE_ACTION } from "@/lib/quote-schema";

type Turnstile = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

/**
 * Cloudflare Turnstile, rendered explicitly so the form keeps hold of the
 * widget. Inside a <form> it adds a hidden `cf-turnstile-response` input that
 * the server action verifies. Tokens are single-use, so whenever `resetKey`
 * changes (each time the action returns) the widget is reset and a retry
 * gets a fresh token.
 */
export function TurnstileWidget({ resetKey }: { resetKey: unknown }) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready || !container.current || !window.turnstile) return;
    const turnstile = window.turnstile;
    widgetId.current = turnstile.render(container.current, {
      sitekey: site.turnstileSiteKey,
      action: QUOTE_ACTION,
      theme: "dark",
      size: "flexible",
    });
    return () => {
      if (widgetId.current) turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [ready]);

  useEffect(() => {
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }, [resetKey]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      {/* Holds the widget's height so the button doesn't jump when it loads */}
      <div ref={container} className="min-h-[65px]" />
    </>
  );
}
