import type { ExecuteValues, RowDataPacket } from "mysql2";

import { pool } from "./mysql";

/**
 * MySQL-backed data layer for the admin CRUD panel and public site.
 *
 * Tables are created automatically on first use (`CREATE TABLE IF NOT
 * EXISTS`) and seeded from the matching array in `src/data/*.ts` the first
 * time a table is empty — so the app works out of the box against any
 * empty MySQL database, no manual migration step required. If you'd
 * rather set the schema up yourself (e.g. via phpMyAdmin on shared
 * hosting), `db/schema.sql` has the same table definitions to import
 * directly; the auto-create is then a harmless no-op.
 *
 * `writeCollection` intentionally replaces a table's full contents in one
 * transaction (DELETE then re-INSERT) rather than diffing row-by-row.
 * That matches how the generic `/api/content/[entity]` routes already
 * call it (they compute the full next-state array), and is simple and
 * correct at the scale of a school site's content (dozens of rows, not
 * millions). If this ever needs to scale up, swap the body of
 * `writeCollection` for row-level INSERT/UPDATE/DELETE — callers don't
 * need to change.
 */

interface TableConfig {
  table: string;
  columns: string[];
  ddl: string;
}

function getDatabaseErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}

const TABLES: Record<string, TableConfig> = {
  posters: {
    table: "posters",
    columns: ["title", "image", "alt", "caption"],
    ddl: `CREATE TABLE IF NOT EXISTS posters (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      image VARCHAR(500) NOT NULL,
      alt VARCHAR(500) NOT NULL,
      caption TEXT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
  news: {
    table: "news",
    columns: ["title", "category", "date", "image", "excerpt", "content", "slug", "author"],
    ddl: `CREATE TABLE IF NOT EXISTS news (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      date DATE NOT NULL,
      image VARCHAR(500) NOT NULL,
      excerpt TEXT NOT NULL,
      content LONGTEXT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      author VARCHAR(255) NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
  announcements: {
    table: "announcements",
    columns: ["title", "date", "image", "description", "href"],
    ddl: `CREATE TABLE IF NOT EXISTS announcements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      date DATE NOT NULL,
      image VARCHAR(500) NOT NULL,
      description TEXT NOT NULL,
      href VARCHAR(500) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
  achievements: {
    table: "achievements",
    columns: ["title", "date", "category", "description", "image", "level"],
    ddl: `CREATE TABLE IF NOT EXISTS achievements (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      date DATE NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      image VARCHAR(500) NOT NULL,
      level VARCHAR(50) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
  extracurriculars: {
    table: "extracurriculars",
    columns: ["name", "icon", "description", "schedule"],
    ddl: `CREATE TABLE IF NOT EXISTS extracurriculars (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      icon VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      schedule VARCHAR(255) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
  gallery: {
    table: "gallery",
    columns: ["src", "alt", "category"],
    ddl: `CREATE TABLE IF NOT EXISTS gallery (
      id INT AUTO_INCREMENT PRIMARY KEY,
      src VARCHAR(500) NOT NULL,
      alt VARCHAR(500) NOT NULL,
      category VARCHAR(50) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
  },
};

function getConfig(name: string): TableConfig {
  const config = TABLES[name];
  if (!config) throw new Error(`Unknown collection: ${name}`);
  return config;
}

function toSqlValue(value: unknown): ExecuteValues {
  if (value === undefined) return null;
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "bigint" ||
    typeof value === "boolean" ||
    value instanceof Date ||
    value instanceof Buffer ||
    value instanceof Uint8Array
  ) {
    return value;
  }

  return JSON.stringify(value);
}

async function ensureTable(name: string): Promise<TableConfig> {
  const config = getConfig(name);

  try {
    await pool.query(config.ddl);
  } catch (error) {
    await pool.query(`SELECT 1 FROM \`${config.table}\` LIMIT 1`);
    console.warn(
      `Could not run schema setup for "${config.table}"; using the existing table instead. ${getDatabaseErrorMessage(error)}`
    );
  }

  return config;
}

async function seedIfEmpty(config: TableConfig, seed: Record<string, unknown>[]) {
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) as count FROM \`${config.table}\``
  );
  const count = Number(rows[0]?.count ?? 0);
  if (count > 0 || seed.length === 0) return;

  for (const item of seed) {
    const values = config.columns.map((col) => toSqlValue(item[col]));
    const placeholders = config.columns.map(() => "?").join(", ");
    await pool.execute(
      `INSERT INTO \`${config.table}\` (id, ${config.columns.map((c) => `\`${c}\``).join(", ")}) VALUES (?, ${placeholders})`,
      [toSqlValue(item.id), ...values]
    );
  }
}

export async function readCollection<T>(name: string, seed: T[]): Promise<T[]> {
  try {
    const config = await ensureTable(name);
    await seedIfEmpty(config, seed as unknown as Record<string, unknown>[]);

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM \`${config.table}\` ORDER BY id ASC`
    );
    return rows as T[];
  } catch (error) {
    console.warn(
      `Falling back to seeded "${name}" data because MySQL is unavailable. ${getDatabaseErrorMessage(error)}`
    );
    return seed;
  }
}

export async function writeCollection<T extends { id: number }>(
  name: string,
  data: T[]
): Promise<void> {
  const config = await ensureTable(name);
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();
    await connection.query(`DELETE FROM \`${config.table}\``);

    for (const item of data as unknown as Record<string, unknown>[]) {
      const values = config.columns.map((col) => toSqlValue(item[col]));
      const placeholders = config.columns.map(() => "?").join(", ");
      await connection.execute(
        `INSERT INTO \`${config.table}\` (id, ${config.columns.map((c) => `\`${c}\``).join(", ")}) VALUES (?, ${placeholders})`,
        [toSqlValue(item.id), ...values]
      );
    }

    await connection.commit();
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

export function getNextId<T extends { id: number }>(items: T[]): number {
  return items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
}
