import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Suggestion = { title: string; reason?: string; focus?: string };

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getJson<{ suggestions: Suggestion[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => setSuggestions(data.suggestions))
      .catch((requestError: unknown) => setError(requestError instanceof Error ? requestError.message : 'Unable to load workout suggestions'));
  }, []);

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      {error ? <p role="alert">Unable to load workout suggestions: {error}</p> : null}
      {!error && suggestions === null ? <p role="status">Loading workout suggestions...</p> : null}
      {!error && suggestions?.length === 0 ? <p>No workout suggestions</p> : null}
      {!error && suggestions?.map((suggestion, index) => (
        <p key={`${suggestion.title}-${index}`}>{suggestion.title}{suggestion.reason ? ` - ${suggestion.reason}` : ''}</p>
      ))}
    </CapabilityCard>
  );
}
