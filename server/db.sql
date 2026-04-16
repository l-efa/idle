CREATE SEQUENCE player_id_seq START 1000;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,                                        -- 1, 2, 3, 4...
  user_id UUID DEFAULT gen_random_uuid() UNIQUE,                -- f2fd-2se3-2332-aewe...
  firebase_uid TEXT UNIQUE NOT NULL,                            -- Link to Firebase Auth UID
  player_id BIGINT UNIQUE DEFAULT nextval('player_id_seq'),     -- 1001, 1002, 1003...,
  username VARCHAR(14) UNIQUE NOT NULL,                         -- dew, jogi, nasu...
  role VARCHAR(10) DEFAULT 'user',                              -- "user" or "admin"
  gold BIGINT DEFAULT 0,
  level INT DEFAULT 1,
  experience BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,                   -- e.g. "Mining", "Woodcutting"
  description TEXT                                    -- e.g. "Mining is used for mining ores"
);

CREATE TABLE user_skills (
  user_id INT REFERENCES users(id) ON DELETE CASCADE,       -- 1, 2, 3, 4...
  skill_id INT REFERENCES skills(id) ON DELETE CASCADE,     -- 1, 2, 3, 4...
  level INT DEFAULT 1,
  experience BIGINT DEFAULT 0,
  PRIMARY KEY (user_id, skill_id)
);

CREATE TABLE items (
  id SERIAL PRIMARY KEY,                      -- 1, 2, 3, 4...
  name VARCHAR(30) UNIQUE NOT NULL,           -- iron pickaxe
  type TEXT NOT NULL,                         -- "material", "weapon", "armor", etc.
  max_stack INT DEFAULT 50,                   -- 1 for non-stackables
  base_attack INT,
  base_defense INT,
  base_value INT,                             -- sell value, etc.
  description TEXT,                           -- "pickaxe is used for mining ores"
  rarity VARCHAR(20) DEFAULT 'common',        -- common, rare, epic, legendary
);

CREATE TABLE user_items (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  base_item_id INT REFERENCES items(id),
  durability INT DEFAULT 100,
  enchant_level INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE user_inventory (
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  item_id INT REFERENCES items(id) ON DELETE CASCADE,
  quantity INT DEFAULT 1,
  PRIMARY KEY (user_id, item_id)
);

INSERT INTO users (firebase_uid, username, role, gold, level, experience)
VALUES ('sadas123rfafas', 'dew', 'admin', 123221, 1, 26);