import type { Metadata, Viewport } from "next";
import LegacyBoot from "@/components/LegacyBoot";
import { MARKUP, SCRIPTS } from "@/lib/legacy";

export const metadata: Metadata = {
  title: "Oftalmologiyada hamşiralik işi",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <meta {...{"name":"color-scheme","content":"light dark"}} />
        <meta {...{"name":"theme-color","content":"#f2f2f7"}} />
        <meta {...{"name":"mobile-web-app-capable","content":"yes"}} />
        <meta {...{"name":"apple-mobile-web-app-capable","content":"yes"}} />
        <meta {...{"name":"apple-mobile-web-app-status-bar-style","content":"default"}} />
        <meta {...{"name":"apple-mobile-web-app-title","content":"Oftalmologiya"}} />
        <link {...{"rel":"stylesheet","href":"/assets/app.css?v=13"}} />
        <link {...{"rel":"stylesheet","href":"/assets/anim.css?v=1"}} />
      </head>
      <body suppressHydrationWarning>
        <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: MARKUP }} />
        <LegacyBoot scripts={SCRIPTS} />
        {children}
      </body>
    </html>
  );
}
