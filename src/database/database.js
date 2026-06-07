import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("barbercare.db");

export default db;



export function createTables() {

  db.execSync(`
    CREATE TABLE IF NOT EXISTS machines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      marca TEXT,
      modelo TEXT
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      machine_id INTEGER,
      tipo TEXT,
      data TEXT
    );
  `);
db.execSync(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    password TEXT
  );
`);
}