import 'server-only';

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { env } from '@/env';
import * as schema from './schema';

const makeDb = (client: ReturnType<typeof postgres>) =>
  drizzle(client, { schema });

export type DB = ReturnType<typeof makeDb>;

declare global {
  var __launchkit_sql__: ReturnType<typeof postgres> | undefined;
  var __launchkit_db__: DB | undefined;
}

export function getDb() {
  if (globalThis.__launchkit_db__) {
    return globalThis.__launchkit_db__;
  }

  if (!env.DATABASE_URL) {
    throw new Error('DATABASE_URL is required to access the database.');
  }

  const client =
    globalThis.__launchkit_sql__ ??
    postgres(env.DATABASE_URL, {
      prepare: false,
    });

  const db = makeDb(client);

  if (process.env.NODE_ENV !== 'production') {
    globalThis.__launchkit_sql__ = client;
    globalThis.__launchkit_db__ = db;
  }

  return db;
}

export { schema };
