import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Ranking = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Ranking[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ leaderboard: Ranking[] }>('/api/leaderboard')
      .then((data) => setLeaderboard(data.leaderboard))
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load leaderboard'));
  }, []);

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      {error ? <p role="alert">Unable to load leaderboard: {error}</p> : null}
      {!error && leaderboard === null ? <p role="status">Loading leaderboard...</p> : null}
      {!error && leaderboard?.length === 0 ? <p>No leaderboard rankings</p> : null}
      {!error && leaderboard?.map((entry) => (
        <p key={entry.teamName}>{entry.rank}. {entry.teamName} - {entry.totalPoints} points</p>
      ))}
    </CapabilityCard>
  );
}
