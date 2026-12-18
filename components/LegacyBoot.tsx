"use client";

import { useEffect } from "react";

/**
 * Asl RTR ilovasining mantiqi (assets/*.js) Next.js ichida mijoz tomonida ishga tushiriladi.
 * Skriptlar ketma-ket yuklanadi: data -> (tools/eyes) -> app.
 * Qo'shimcha: har bir sahifa/tab almashuvida <html data-nav> belgisi qo'yiladi — silliq paydo bo'lish animatsiyalari uchun.
 */
export default function LegacyBoot({ scripts }: { scripts: string[] }) {
  useEffect(() => {
    const w = window as unknown as { __rtrBooted?: boolean };
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flag = () => {
      root.setAttribute("data-nav", "1");
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => root.removeAttribute("data-nav"), 1000);
    };
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && el.closest && el.closest("[data-tab], .chip, .tabs a, #tabs a, .seg button, .bnav a, .tabbar a, .sidebar a")) flag();
    };
    window.addEventListener("hashchange", flag);
    document.addEventListener("click", onClick, true);
    flag();

    if (!w.__rtrBooted) {
      w.__rtrBooted = true;
      let i = 0;
      const next = () => {
        if (i >= scripts.length) return;
        const s = document.createElement("script");
        s.src = scripts[i++];
        s.async = false;
        s.onload = next;
        s.onerror = next;
        document.body.appendChild(s);
      };
      next();
    }
    return () => {
      window.removeEventListener("hashchange", flag);
      document.removeEventListener("click", onClick, true);
    };
  }, [scripts]);
  return null;
}
