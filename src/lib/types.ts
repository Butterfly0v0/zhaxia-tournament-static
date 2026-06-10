export type TournamentStatus = "DRAFT" | "OPEN" | "CLOSED" | "COMPLETED";

export type Game = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
};

export type Tier = {
  id: string;
  name: string;
};

export type Player = {
  id: string;
  nickname: string;
  startGgTag?: string | null;
  startGgUniqueCode?: string | null;
  isVirtual?: boolean;
};

export type TournamentPlacement = {
  id: string;
  userId: string;
  nickname: string;
  placement: number;
  pointsAwarded: number;
};

export type TournamentRegistration = {
  userId: string;
  nickname: string;
};

export type StartGgEntrant = {
  id: string;
  name: string;
};

export type Tournament = {
  id: string;
  title: string;
  description?: string;
  gameId: string;
  tierId: string;
  status: TournamentStatus;
  startDate: string;
  regDeadline: string;
  maxPlayers?: number | null;
  startGgUrl?: string | null;
  startGgEntrants?: StartGgEntrant[];
  lastSyncedAt?: string | null;
  registrations?: TournamentRegistration[];
  placements?: TournamentPlacement[];
};

export type SiteConfig = {
  title: string;
  description: string;
  mainSiteUrl?: string;
};
