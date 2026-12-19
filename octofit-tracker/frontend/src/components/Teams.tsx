import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load teams'));
  }, []);

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      {error ? <p role="alert">Unable to load teams: {error}</p> : null}
      {!error && teams === null ? <p role="status">Loading teams...</p> : null}
      {!error && teams?.length === 0 ? <p>No teams</p> : null}
      {!error && teams?.map((team, index) => (
        <p key={`${team.name}-${index}`}>{team.name}{team.mascot ? ` - ${team.mascot}` : ''}</p>
      ))}
    </CapabilityCard>
  );
}
