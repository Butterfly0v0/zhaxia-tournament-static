import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function Header() {
  const site = getSiteConfig();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/EbifightClub-logo.png"
            alt="炸虾格斗会 Ebifight Club"
            width={200}
            height={56}
            className="h-10 w-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/rankings" className="hover:text-primary transition-colors">
            排行榜
          </Link>
          <Link href="/lookup" className="hover:text-primary transition-colors">
            查询成绩
          </Link>
          {site.mainSiteUrl && (
            <a
              href={site.mainSiteUrl}
              className="hover:text-primary transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              赛事报名
            </a>
          )}
        </nav>

        {site.mainSiteUrl && (
          <Button size="sm" asChild>
            <a href={site.mainSiteUrl} target="_blank" rel="noopener noreferrer">
              前往主站
            </a>
          </Button>
        )}
      </div>
    </header>
  );
}
