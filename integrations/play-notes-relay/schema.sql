CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, payload TEXT, receipt TEXT, created INTEGER DEFAULT (unixepoch()), next INTEGER DEFAULT 0);
CREATE INDEX IF NOT EXISTS pending ON notes(next) WHERE receipt IS NULL;
