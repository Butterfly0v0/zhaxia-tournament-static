import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="text-center space-y-4 py-16">
      <h1 className="text-3xl font-bold">页面不存在</h1>
      <p className="text-muted-foreground">你访问的页面可能已被移除或尚未发布。</p>
      <Button asChild>
        <Link href="/">返回首页</Link>
      </Button>
    </div>
  );
}
