import { getPlayerById, getPlayers } from "./content";
import type { Player } from "./types";

export function getStartGgProfileUrl(uniqueCode: string | null | undefined): string | null {
  if (!uniqueCode?.trim()) return null;
  return `https://www.start.gg/user/${encodeURIComponent(uniqueCode.trim())}`;
}

export function searchPlayers(query: string, limit = 20): Player[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return getPlayers()
    .filter((player) => {
      const nickname = player.nickname.toLowerCase();
      const id = player.id.toLowerCase();
      return nickname.includes(q) || id.includes(q) || id === q;
    })
    .slice(0, limit);
}

export function getPlayerForPublicLookup(id: string): Player | undefined {
  return getPlayerById(id);
}
