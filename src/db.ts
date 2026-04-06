import { Database } from "bun:sqlite";

export const db = new Database("odps_meta.db");

// Initialize table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS odps_tables (
    table_name TEXT PRIMARY KEY,
    description TEXT,
    fields TEXT,
    created_at TEXT,
    updated_at TEXT
  )
`);

export interface OdpsField {
  name: string;
  type: string;
  comment?: string;
}

export interface OdpsTable {
  table_name: string;
  description: string;
  fields: OdpsField[];
  created_at: string;
  updated_at: string;
}
