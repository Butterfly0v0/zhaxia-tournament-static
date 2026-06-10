import Link from "next/link";
import { RankingsTable } from "@/components/rankings-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGames } from "@/lib/content";
import { getGameRankings } from "@/lib/points";

export default function RankingsPage() {
  const games = getGames();

  const rankingsByGame = games.map((game) => ({
    game,
    rankings: getGameRankings(game.id, 20),
  }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">排行榜</h1>
        <p className="text-muted-foreground mt-2">按游戏独立排名，积分来自已完成赛事的最终名次</p>
      </div>

      {games.length === 0 ? (
        <p className="text-muted-foreground">暂无游戏数据。</p>
      ) : (
        rankingsByGame.map(({ game, rankings }) => (
          <Card key={game.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{game.name}</CardTitle>
              <Link href={`/games/${game.slug}`} className="text-sm text-primary hover:underline">
                查看赛事
              </Link>
            </CardHeader>
            <CardContent>
              <RankingsTable rankings={rankings} />
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
