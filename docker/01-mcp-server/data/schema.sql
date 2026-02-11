CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email) VALUES
  ('Claude', 'claude@anthropic.com'),
  ('Assistant', 'assistant@example.com'),
  ('MCP Server', 'mcp@example.com');
