import type { HealthResponse } from '@merge-trial/shared';
import { useEffect, useState } from 'react';

export function App() {
  const [status, setStatus] = useState('Checking server');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<HealthResponse>;
      })
      .then(() => setStatus('Server is up'))
      .catch(() => setStatus('Server is not reachable'));
  }, []);

  return (
    <main>
      <h1>Merge Trial</h1>
      <p>{status}</p>
    </main>
  );
}
