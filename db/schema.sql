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

-- Counts wrong passwords for one email from one IP address. A row is removed after a
-- correct password, or 15 minutes after the last try that counted.
CREATE TABLE IF NOT EXISTS sign_in_tries (
  email    TEXT NOT NULL,
  ip       TEXT NOT NULL,
  tries    INTEGER NOT NULL DEFAULT 1,
  last_try TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (email, ip)
);

-- What people write on the contact page. The order number is what they typed, so it can
-- be empty or wrong.
CREATE TABLE IF NOT EXISTS messages (
  id           SERIAL PRIMARY KEY,
  email        TEXT NOT NULL,
  order_number INTEGER,
  message      TEXT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Counts the messages from one IP address. The hour starts with the first one.
CREATE TABLE IF NOT EXISTS message_counts (
  ip      TEXT PRIMARY KEY,
  sent    INTEGER NOT NULL DEFAULT 1,
  started TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- checkout_key is made by the browser once for each checkout. The UNIQUE rule
-- means the same checkout can never be saved as two orders.
CREATE TABLE IF NOT EXISTS orders (
  id           INTEGER GENERATED ALWAYS AS IDENTITY (START WITH 1001) PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES users(id),
  checkout_key UUID NOT NULL,
  status       TEXT NOT NULL DEFAULT 'placed'
               CHECK (status IN ('placed', 'shipped', 'delivered', 'cancelled')),
  payment      TEXT NOT NULL CHECK (payment IN ('cod', 'paid_test')),
  subtotal     INTEGER NOT NULL,
  delivery     INTEGER NOT NULL,
  total        INTEGER NOT NULL,
  name         TEXT NOT NULL,
  phone        TEXT NOT NULL,
  area         TEXT NOT NULL,
  address      TEXT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, checkout_key)
);

-- Name and price are copied here, so an old order stays correct even if the
-- product is renamed or its price changes later.
CREATE TABLE IF NOT EXISTS order_items (
  id              SERIAL PRIMARY KEY,
  order_id        INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  variant_id      INTEGER NOT NULL REFERENCES variants(id),
  product_name    TEXT NOT NULL,
  size            TEXT NOT NULL,
  colour          TEXT NOT NULL,
  price           INTEGER NOT NULL,
  quantity        INTEGER NOT NULL CHECK (quantity > 0),
  from_suggestion BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS order_items_order_id ON order_items (order_id);

-- Photos uploaded in the admin area. Vercel cannot keep files that are added
-- after a deploy, so they are stored here and served by src/app/images.
CREATE TABLE IF NOT EXISTS images (
  id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data BYTEA NOT NULL
);
