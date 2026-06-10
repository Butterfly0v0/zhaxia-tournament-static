import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { getSiteConfig } from "@/lib/content";
import "./globals.css";

const site = getSiteConfig();

export const metadata: Metadata = {
  title: `${site.title} - 赛事展示`,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        <main className="container mx-auto px-4 py-8 min-h-[calc(100vh-4rem)]">{children}</main>
        <footer className="border-t py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {site.title} · 静态展示站
        </footer>
      </body>
    </html>
  );
}
