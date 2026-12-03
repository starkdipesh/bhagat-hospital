import { defineConfig } from 'drizzle-kit';

try {
  process.loadEnvFile('.env');
} catch {
  // .env is optional when env vars are provided by the host
}

const rawUrl = process.env.DATABASE_URL ?? '';
const isMysql = rawUrl.startsWith('mysql://');
const url =
  isMysql && !rawUrl.includes('allowPublicKeyRetrieval')
    ? `${rawUrl}${rawUrl.includes('?') ? '&' : '?'}allowPublicKeyRetrieval=true`
    : rawUrl;

export default defineConfig({
  schema: isMysql ? './server/src/db/schema.mysql.ts' : './server/src/db/schema.ts',
  out: './server/drizzle',
  dialect: isMysql ? 'mysql' : 'postgresql',
  dbCredentials: {
    url,
  },
});
