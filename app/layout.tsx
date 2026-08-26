import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Cooktube × 먹세편살 — 있는 재료로 요리하기", description: "먹세편살의 요리 영상을 재료와 레시피로 정리하는 Cooktube.", icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ko"><body>{children}</body></html>; }
