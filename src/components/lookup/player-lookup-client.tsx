"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Player } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function PlayerLookupClient({ players }: { players: Player[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return players
      .filter((player) => {
        const nickname = player.nickname.toLowerCase();
        const id = player.id.toLowerCase();
        return nickname.includes(q) || id.includes(q) || id === q;
      })
      .slice(0, 20);
  }, [players, query]);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">查询成绩</h1>
        <p className="text-muted-foreground">通过选手 ID 或昵称查询参赛记录。</p>
      </div>

      <form
        className="flex flex-col sm:flex-row gap-3 max-w-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex-1 space-y-2">
          <Label htmlFor="lookup-q">选手 ID / 昵称</Label>
          <Input
            id="lookup-q"
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="支持部分匹配，如昵称片段或选手 ID"
          />
        </div>
        <Button type="button" className="sm:self-end" onClick={() => setQuery(query.trim())}>
          查询
        </Button>
      </form>

      {query.trim() && (
        <Card>
          <CardHeader>
            <CardTitle>查询结果{results.length > 0 ? ` (${results.length})` : ""}</CardTitle>
          </CardHeader>
          <CardContent>
            {results.length === 0 ? (
              <p className="text-muted-foreground">未找到匹配的选手，请换个关键词试试。</p>
            ) : (
              <ul className="divide-y">
                {results.map((user) => (
                  <li key={user.id} className="py-3 flex items-center justify-between gap-4">
                    <Link
                      href={`/lookup/${user.id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {user.nickname}
                    </Link>
                    {user.isVirtual && <Badge variant="warning">虚拟</Badge>}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
