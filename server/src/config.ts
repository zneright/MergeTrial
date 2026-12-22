import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Resolves to the repo root from both src/ and dist/.
const envFile = fileURLToPath(new URL('../../.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

function read(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

export const config = {
  port: Number(read('PORT') ?? 3001),
  publicBaseUrl: read('PUBLIC_BASE_URL')?.replace(/\/+$/, ''),
  anthropicApiKey: read('ANTHROPIC_API_KEY'),
  twilio: {
    accountSid: read('TWILIO_ACCOUNT_SID'),
    authToken: read('TWILIO_AUTH_TOKEN'),
    phoneNumber: read('TWILIO_PHONE_NUMBER'),
  },
  githubToken: read('GITHUB_TOKEN'),
};
