import type { HealthResponse } from '@merge-trial/shared';
import express from 'express';
import { config } from './config.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    const { accountSid, authToken, phoneNumber } = config.twilio;
    const body: HealthResponse = {
      status: 'ok',
      uptimeSeconds: Math.round(process.uptime()),
      configured: {
        anthropic: Boolean(config.anthropicApiKey),
        twilio: Boolean(accountSid && authToken && phoneNumber),
        github: Boolean(config.githubToken),
        publicUrl: Boolean(config.publicBaseUrl),
      },
    };
    res.json(body);
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  return app;
}
