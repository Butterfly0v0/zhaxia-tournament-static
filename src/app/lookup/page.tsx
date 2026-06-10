import { PlayerLookupClient } from "@/components/lookup/player-lookup-client";
import { getPlayers } from "@/lib/content";

export default function LookupPage() {
  const players = getPlayers();
  return <PlayerLookupClient players={players} />;
}
