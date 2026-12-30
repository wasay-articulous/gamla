-- Every table the store needs. Safe to run again: it never drops data.

CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order  INTEGER NOT NULL
);

-- light, watering and pet_safe are only filled in for plants.
CREATE TABLE IF NOT EXISTS products (
  id            SERIAL PRIMARY KEY,
  category_id   INTEGER NOT NULL REFERENCES categories(id),
  slug          TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  also_known_as TEXT NOT NULL DEFAULT '',
  summary       TEXT NOT NULL,
  description   TEXT NOT NULL,
  image         TEXT NOT NULL,
  light         TEXT CHECK (light IN ('low', 'shade', 'sun')),
  watering      TEXT CHECK (watering IN ('rarely', 'weekly', 'often')),
  pet_safe      BOOLEAN,
  is_hidden     BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

-- A short line under the photo, such as "Photo shows Cream". Added after the
-- first version, so ALTER TABLE adds it to databases that already exist.
ALTER TABLE products ADD COLUMN IF NOT EXISTS image_note TEXT NOT NULL DEFAULT '';

-- One row for each size and colour. Price and stock are kept here.
-- The CHECK on stock means the database itself refuses to go below zero.
CREATE TABLE IF NOT EXISTS variants (
  id         SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id),
  size       TEXT NOT NULL,
  colour     TEXT NOT NULL DEFAULT '',
  price      INTEGER NOT NULL CHECK (price > 0),
  stock      INTEGER NOT NULL CHECK (stock >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (product_id, size, colour)
);

-- Passwords are never stored. password_hash is the bcrypt result, which cannot
-- be turned back into the password.
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- One row for each signed-in browser. Signing out deletes the row.
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
