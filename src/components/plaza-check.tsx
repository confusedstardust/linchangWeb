"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { loginPath, teacherEcosystemPath, type Locale } from "@/lib/i18n";

type Widget = {
  render: (node: HTMLDivElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

export default function PlazaCheck({ siteKey, locale, onPass }: {
  siteKey?: string; locale: Locale; onPass?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const en = locale === "en";
  const pass = useRef(onPass);
  useEffect(() => { pass.current = onPass; }, [onPass]);
  useEffect(() => {
    if (!siteKey || failed) return;
    const fail = () => setFailed(true);
    if (!ready) {
      const timer = setTimeout(fail, 8000);
      return () => clearTimeout(timer);
    }
    const widget = (window as Window & { turnstile?: Widget }).turnstile;
    let active = true;
    let id: string | undefined;
    const marker = "plaza-verified";
    const timer = setTimeout(fail, 90000);
    try {
      if (!box.current || !widget || Date.now() - Number(sessionStorage.getItem(marker)) < 10000) {
        clearTimeout(timer);
        const stop = setTimeout(fail, 0);
        return () => clearTimeout(stop);
      }
      id = widget.render(box.current, {
        sitekey: siteKey, action: "teacher_plaza", appearance: "interaction-only", retry: "never",
        "error-callback": fail, "expired-callback": fail, "timeout-callback": fail,
        callback: async (token: string) => {
          if (!active) return;
          try {
            const res = await fetch("/api/browser-verification/verify", {
              method: "POST", headers: {"Content-Type":"application/json"},
              body: JSON.stringify({token}), signal: AbortSignal.timeout(8000),
            });
            if (!active) return;
            if (res.status !== 204) return fail();
            sessionStorage.setItem(marker, String(Date.now()));
            if (pass.current) pass.current();
            else location.reload();
          } catch { if (active) fail(); }
        },
      });
    } catch { setTimeout(fail, 0); }
    return () => {
      active = false;
      clearTimeout(timer);
      if (id) widget?.remove(id);
    };
  }, [ready, failed, retry, siteKey]);

  return <section style={{maxWidth:520, margin:"12vh auto",padding:24,textAlign:"center"}}>
    <p role="status">{!siteKey ? (en ? "Please wait a minute before continuing." : "访问较快，请稍等一分钟再继续。")
      : failed ? (en ? "Verification unavailable. Please retry or sign in." : "暂时无法验证，请重试或登录后继续。")
      : (en ? "Checking your browser…" : "正在验证浏览器，请稍候…")}</p>
    {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
      onReady={() => setReady(true)} onError={() => setFailed(true)} />}
    <div ref={box} />
    {(failed || !siteKey) && <button onClick={() => {
      if (!ready || !siteKey) return location.reload();
      sessionStorage.removeItem("plaza-verified");
      setFailed(false); setRetry(n => n + 1);
    }}>{en ? "Retry" : "重试"}</button>}
    <p><a href={teacherEcosystemPath(locale)}>{en ? "Browse resources" : "返回教师广场"}</a>
      {" · "}<a href={loginPath(locale)}>{en ? "Sign in" : "登录"}</a></p>
  </section>;
}
