import { getGameById, getPlayerById, getTierById, getTournaments } from "./content";
import type { Game, Tier, Tournament } from "./types";

export type RankingEntry = {
  userId: string;
  nickname: string;
  startGgTag: string | null;
  isVirtual: boolean;
  totalPoints: number;
  tournamentCount: number;
  rank: number;
};

export type PlayerPlacementRow = {
  id: string;
  placement: number;
  pointsAwarded: number;
  tournament: {
    id: string;
    title: string;
    startDate: string;
    game: Game;
    tier: Tier;
  };
};

export function getGameRankings(gameId: string, limit = 50): RankingEntry[] {
  const placements = getTournaments()
    .filter((t) => t.gameId === gameId && t.status === "COMPLETED")
    .flatMap((t) => t.placements ?? []);

  const map = new Map<
    string,
    {
      nickname: string;
      startGgTag: string | null;
      isVirtual: boolean;
      totalPoints: number;
      tournamentCount: number;
    }
  >();

  for (const p of placements) {
    const player = getPlayerById(p.userId);
    const existing = map.get(p.userId);
    if (existing) {
      existing.totalPoints += p.pointsAwarded;
      existing.tournamentCount += 1;
    } else {
      map.set(p.userId, {
        nickname: p.nickname ?? player?.nickname ?? "未知选手",
        startGgTag: player?.startGgTag ?? null,
        isVirtual: player?.isVirtual ?? false,
        totalPoints: p.pointsAwarded,
        tournamentCount: 1,
      });
    }
  }

  const sorted = [...map.entries()]
    .map(([userId, data]) => ({ userId, ...data }))
    .sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
      return b.tournamentCount - a.tournamentCount;
    })
    .slice(0, limit);

  return sorted.map((entry, index) => ({
    ...entry,
    rank: index + 1,
  }));
}

export function getUserGameStats(userId: string): {
  placements: PlayerPlacementRow[];
  totalPoints: number;
  tournamentCount: number;
} {
  const rows: PlayerPlacementRow[] = [];

  for (const tournament of getTournaments()) {
    if (tournament.status !== "COMPLETED") continue;
    const placement = tournament.placements?.find((p) => p.userId === userId);
    if (!placement) continue;

    const game = getGameById(tournament.gameId);
    const tier = getTierById(tournament.tierId);
    if (!game || !tier) continue;

    rows.push({
      id: placement.id,
      placement: placement.placement,
      pointsAwarded: placement.pointsAwarded,
      tournament: {
        id: tournament.id,
        title: tournament.title,
        startDate: tournament.startDate,
        game,
        tier,
      },
    });
  }

  rows.sort((a, b) => new Date(b.tournament.startDate).getTime() - new Date(a.tournament.startDate).getTime());

  const totalPoints = rows.reduce((sum, p) => sum + p.pointsAwarded, 0);
  return { placements: rows, totalPoints, tournamentCount: rows.length };
}

export function enrichTournament(tournament: Tournament) {
  return {
    ...tournament,
    game: getGameById(tournament.gameId),
    tier: getTierById(tournament.tierId),
  };
}
