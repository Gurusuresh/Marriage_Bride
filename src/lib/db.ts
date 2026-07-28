import fs from 'fs';
import path from 'path';
import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

export interface Invitee {
  id: number;
  name: string;
  phone: string;
  guests: number;
  events: string;
  status: 'sent' | 'failed' | 'simulated';
  whatsapp_msg_id?: string;
  created_at: string;
}

let dbInstance: Database | null = null;
const dbPath = process.env.DATABASE_PATH || './wedding.db';
const fallbackJsonPath = path.resolve(process.cwd(), 'invitees_fallback.json');

async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;

  try {
    const fullPath = path.resolve(process.cwd(), dbPath);
    dbInstance = await open({
      filename: fullPath,
      driver: sqlite3.Database,
    });

    await dbInstance.exec(`
      CREATE TABLE IF NOT EXISTS invitees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT NOT NULL,
        guests INTEGER DEFAULT 1,
        events TEXT,
        status TEXT DEFAULT 'simulated',
        whatsapp_msg_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    return dbInstance;
  } catch (error) {
    console.warn('SQLite native database fallback active:', error);
    return null as unknown as Database;
  }
}

// Fallback helper for JSON storage if SQLite driver native binding has issues in specific node environments
function readFallbackStore(): Invitee[] {
  if (!fs.existsSync(fallbackJsonPath)) {
    fs.writeFileSync(fallbackJsonPath, JSON.stringify([]));
    return [];
  }
  try {
    const raw = fs.readFileSync(fallbackJsonPath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeFallbackStore(data: Invitee[]) {
  fs.writeFileSync(fallbackJsonPath, JSON.stringify(data, null, 2));
}

export async function addInvitee(data: {
  name: string;
  phone: string;
  guests: number;
  events: string[];
  status: 'sent' | 'failed' | 'simulated';
  whatsapp_msg_id?: string;
}): Promise<Invitee> {
  const eventsStr = data.events.join(', ');
  const db = await getDb();

  if (db) {
    try {
      const result = await db.run(
        `INSERT INTO invitees (name, phone, guests, events, status, whatsapp_msg_id) VALUES (?, ?, ?, ?, ?, ?)`,
        [data.name, data.phone, data.guests, eventsStr, data.status, data.whatsapp_msg_id || '']
      );

      const newRecord = await db.get<Invitee>(
        `SELECT * FROM invitees WHERE id = ?`,
        [result.lastID]
      );
      if (newRecord) return newRecord;
    } catch (e) {
      console.error('Error inserting into SQLite:', e);
    }
  }

  // Fallback storage execution
  const store = readFallbackStore();
  const newInvitee: Invitee = {
    id: store.length + 1,
    name: data.name,
    phone: data.phone,
    guests: data.guests,
    events: eventsStr,
    status: data.status,
    whatsapp_msg_id: data.whatsapp_msg_id || '',
    created_at: new Date().toISOString(),
  };
  store.push(newInvitee);
  writeFallbackStore(store);
  return newInvitee;
}

export async function getAllInvitees(): Promise<Invitee[]> {
  const db = await getDb();
  if (db) {
    try {
      const rows = await db.all<Invitee[]>(
        `SELECT * FROM invitees ORDER BY id DESC`
      );
      return rows;
    } catch (e) {
      console.error('Error fetching SQLite invitees:', e);
    }
  }

  const store = readFallbackStore();
  return store.sort((a, b) => b.id - a.id);
}
