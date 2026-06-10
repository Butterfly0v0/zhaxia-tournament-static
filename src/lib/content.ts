import siteConfig from "../../content/site.json";
import gamesData from "../../content/games.json";
import tiersData from "../../content/tiers.json";
import playersData from "../../content/players.json";
import tournamentsData from "../../content/tournaments.json";
import type { Game, Player, SiteConfig, Tier, Tournament } from "./types";

export function getSiteConfig(): SiteConfig {
  return siteConfig as SiteConfig;
}

export function getGames(): Game[] {
  return (gamesData as Game[]).filter((g) => g.isActive).sort((a, b) => a.name.localeCompare(b.name));
}

export function getAllGames(): Game[] {
  return gamesData as Game[];
}

export function getGameBySlug(slug: string): Game | undefined {
  return getAllGames().find((g) => g.slug === slug && g.isActive);
}

export function getGameById(id: string): Game | undefined {
  return getAllGames().find((g) => g.id === id);
}

export function getTiers(): Tier[] {
  return tiersData as Tier[];
}

export function getTierById(id: string): Tier | undefined {
  return getTiers().find((t) => t.id === id);
}

export function getPlayers(): Player[] {
  return playersData as Player[];
}

export function getPlayerById(id: string): Player | undefined {
  return getPlayers().find((p) => p.id === id);
}

export function getTournaments(): Tournament[] {
  return tournamentsData as Tournament[];
}

export function getTournamentById(id: string): Tournament | undefined {
  return getTournaments().find((t) => t.id === id);
}

export function getTournamentsByGameId(gameId: string): Tournament[] {
  return getTournaments()
    .filter((t) => t.gameId === gameId)
    .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
}

export function getUpcomingTournaments(limit = 6): Tournament[] {
  return getTournaments()
    .filter((t) => t.status === "OPEN" || t.status === "CLOSED")
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, limit);
}
