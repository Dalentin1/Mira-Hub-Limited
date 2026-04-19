import { Pool, type QueryResult, type QueryResultRow } from "pg";

const connectionString = process.env.DATABASE_URL?.trim();

type DbClient = {
  pool: Pool;
  query: <T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ) => Promise<QueryResult<T>>;
};

const globalForDb = globalThis as unknown as { db?: DbClient };

function createPool() {
  return new Pool({
    connectionString,
    connectionTimeoutMillis: 10_000,
    idleTimeoutMillis: 10_000,
    keepAlive: true,
    keepAliveInitialDelayMillis: 0,
    max: 10,
  });
}

function isRetryableDbError(error: unknown) {
  if (!error || typeof error !== "object") {
    return false;
  }

  const code = "code" in error ? error.code : undefined;

  return (
    code === "EAI_AGAIN" ||
    code === "ENOTFOUND" ||
    code === "ECONNRESET" ||
    code === "ETIMEDOUT"
  );
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createDbClient(): DbClient {
  const pool = createPool();

  const query: DbClient["query"] = async <T extends QueryResultRow>(
    text: string,
    params?: unknown[],
  ) => {
    const maxAttempts = 4;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        return await pool.query<T>(text, params);
      } catch (error) {
        if (!isRetryableDbError(error) || attempt === maxAttempts) {
          throw error;
        }

        const delayMs = attempt * 400;
        console.warn(
          `Retrying database query after transient connection error (attempt ${attempt}/${maxAttempts})`,
        );
        await wait(delayMs);
      }
    }

    throw new Error("Database query failed after retries");
  };

  return { pool, query };
}

export const db = globalForDb.db ?? createDbClient();

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}
