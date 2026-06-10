import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayerLink } from "@/components/player-link";
import { TournamentStatusBadge } from "@/components/tournament-status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getSiteConfig, getTournaments } from "@/lib/content";
import { enrichTournament } from "@/lib/points";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  const ids = getTournaments().map((t) => ({ id: t.id }));
  return ids.length > 0 ? ids : [{ id: "_" }];
}

export default async function TournamentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "_") notFound();
  const site = getSiteConfig();
  const raw = getTournaments().find((t) => t.id === id);
  if (!raw) notFound();

  const tournament = enrichTournament(raw);
  if (!tournament.game || !tournament.tier) notFound();

  const placements = tournament.placements ?? [];
  const registrations = tournament.registrations ?? [];
  const startGgEntrants = tournament.startGgEntrants ?? [];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">{tournament.title}</CardTitle>
              <CardDescription className="mt-2">
                <Link href={`/games/${tournament.game.slug}`} className="hover:underline">
                  {tournament.game.name}
                </Link>
                {" · "}
                {tournament.tier.name}
              </CardDescription>
            </div>
            <TournamentStatusBadge status={tournament.status} />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {tournament.description && <p>{tournament.description}</p>}

          <div className="grid gap-2 text-sm">
            <p>
              <span className="text-muted-foreground">比赛日期：</span>
              {formatDate(tournament.startDate)}
            </p>
            <p>
              <span className="text-muted-foreground">报名截止：</span>
              {formatDate(tournament.regDeadline)}
            </p>
            {tournament.maxPlayers != null && (
              <p>
                <span className="text-muted-foreground">人数上限：</span>
                {registrations.length} / {tournament.maxPlayers}
              </p>
            )}
          </div>

          {tournament.status === "OPEN" && site.mainSiteUrl && (
            <Button asChild>
              <a href={site.mainSiteUrl} target="_blank" rel="noopener noreferrer">
                前往主站报名
              </a>
            </Button>
          )}

          {tournament.startGgUrl && tournament.status === "OPEN" && (
            <div className="rounded-md bg-blue-50 border border-blue-200 p-4 text-sm">
              <p className="font-medium text-blue-800 mb-2">报名说明</p>
              <p className="text-blue-700">
                对阵与赛程以 start.gg 为准。如需在本站报名，请前往主站完成。
              </p>
              <Button variant="outline" size="sm" className="mt-3" asChild>
                <a href={tournament.startGgUrl} target="_blank" rel="noopener noreferrer">
                  查看 start.gg 赛事页面
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {tournament.status === "COMPLETED" && placements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>比赛结果</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-2 pr-4">名次</th>
                  <th className="pb-2 pr-4">选手</th>
                  <th className="pb-2">积分</th>
                </tr>
              </thead>
              <tbody>
                {placements.map((p) => (
                  <tr key={p.id} className="border-b last:border-0">
                    <td className="py-2 pr-4 font-bold">#{p.placement}</td>
                    <td className="py-2 pr-4">
                      <PlayerLink userId={p.userId} nickname={p.nickname} />
                    </td>
                    <td className="py-2 text-primary font-medium">+{p.pointsAwarded}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {startGgEntrants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>start.gg 参赛选手 ({startGgEntrants.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {startGgEntrants.map((e) => (
                <span key={e.id} className="rounded-full bg-muted px-3 py-1 text-sm">
                  {e.name}
                </span>
              ))}
            </div>
            {tournament.lastSyncedAt && (
              <p className="text-xs text-muted-foreground mt-3">
                数据同步自 start.gg · {formatDate(tournament.lastSyncedAt)}
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {tournament.status !== "COMPLETED" && registrations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>
              报名选手 ({registrations.length}
              {tournament.maxPlayers ? ` / ${tournament.maxPlayers}` : ""})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {registrations.map((r) => (
                <PlayerLink
                  key={r.userId}
                  userId={r.userId}
                  nickname={r.nickname}
                  variant="chip"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
