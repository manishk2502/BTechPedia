import { openDB } from 'idb';

const DB_NAME = 'NotesDB';
const STORE_NAME = 'notes';

export async function initDB() {
  return openDB(DB_NAME, 2, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
      if (oldVersion < 2) {
        // Future schema upgrades can go here
      }
    },
  });
}

export async function addNote(note) {
  const db = await initDB();
  return db.put(STORE_NAME, note);
}

export async function getAllNotes() {
  const db = await initDB();
  return db.getAll(STORE_NAME);
}

export async function deleteNote(id) {
  const db = await initDB();
  return db.delete(STORE_NAME, id);
}