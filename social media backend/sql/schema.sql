-- -- Create database tables for the social media platform
-- -- This script creates tables for implemented features only; create tables for like, comment and follow features

-- -- TODO: Create tables for like, comment and follow features
-- -- TODO: Create indexes for better performance

-- -- Users table
-- CREATE TABLE IF NOT EXISTS users (
--     id SERIAL PRIMARY KEY,
--     username VARCHAR(30) UNIQUE NOT NULL,
--     email VARCHAR(255) UNIQUE NOT NULL,
--     password_hash VARCHAR(255) NOT NULL,
--     full_name VARCHAR(100) NOT NULL,
--     is_deleted BOOLEAN DEFAULT FALSE,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- Posts table
-- CREATE TABLE IF NOT EXISTS posts (
--     id SERIAL PRIMARY KEY,
--     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--     content TEXT NOT NULL,
--     media_url TEXT,
--     comments_enabled BOOLEAN DEFAULT TRUE,
--     is_deleted BOOLEAN DEFAULT FALSE,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- Update timestamp trigger function
-- CREATE OR REPLACE FUNCTION update_updated_at_column()
-- RETURNS TRIGGER AS $$
-- BEGIN
--     NEW.updated_at = CURRENT_TIMESTAMP;
--     RETURN NEW;
-- END;
-- $$ language 'plpgsql';

-- -- Apply update timestamp triggers
-- CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
--     FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
--     FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();






-- Create database tables for the social media platform

-- Users
-- CREATE TABLE IF NOT EXISTS users (
--   id SERIAL PRIMARY KEY,
--   username VARCHAR(30) UNIQUE NOT NULL,
--   email VARCHAR(255) UNIQUE NOT NULL,
--   password_hash VARCHAR(255) NOT NULL,
--   full_name VARCHAR(100) NOT NULL,
--   is_deleted BOOLEAN DEFAULT FALSE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- Posts
-- CREATE TABLE IF NOT EXISTS posts (
--   id SERIAL PRIMARY KEY,
--   user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--   content TEXT NOT NULL,
--   media_url TEXT,
--   comments_enabled BOOLEAN DEFAULT TRUE,
--   is_deleted BOOLEAN DEFAULT FALSE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- Follows (follower -> followee)
-- CREATE TABLE IF NOT EXISTS follows (
--   follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--   followee_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   PRIMARY KEY (follower_id, followee_id),
--   CHECK (follower_id <> followee_id)
-- );

-- -- Likes
-- CREATE TABLE IF NOT EXISTS likes (
--   user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--   post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   PRIMARY KEY (user_id, post_id)
-- );

-- -- Comments
-- CREATE TABLE IF NOT EXISTS comments (
--   id SERIAL PRIMARY KEY,
--   post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
--   user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
--   text TEXT NOT NULL,
--   is_deleted BOOLEAN DEFAULT FALSE,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- -- trigger to update updated_at
-- CREATE OR REPLACE FUNCTION update_updated_at_column()
-- RETURNS TRIGGER AS $$
-- BEGIN
--   NEW.updated_at = CURRENT_TIMESTAMP;
--   RETURN NEW;
-- END;
-- $$ LANGUAGE plpgsql;

-- DO $$
-- BEGIN
--   IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_users_updated_at') THEN
--     CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
--       FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
--   END IF;

--   IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_posts_updated_at') THEN
--     CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON posts
--       FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
--   END IF;

--   IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_comments_updated_at') THEN
--     CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments
--       FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
--   END IF;
-- END$$;

-- -- Indexes
-- CREATE INDEX IF NOT EXISTS idx_posts_user_id_created_at ON posts(user_id, created_at DESC) WHERE is_deleted = FALSE;
-- CREATE INDEX IF NOT EXISTS idx_comments_post_id_created_at ON comments(post_id, created_at DESC) WHERE is_deleted = FALSE;
-- CREATE INDEX IF NOT EXISTS idx_likes_post_id ON likes(post_id);
-- CREATE INDEX IF NOT EXISTS idx_follows_follower ON follows(follower_id);
-- CREATE INDEX IF NOT EXISTS idx_follows_followee ON follows(followee_id);






















-- ========================================
-- Toddle Social Media Backend Schema
-- ========================================

-- ---------------------------
-- 1. Users Table
-- ---------------------------
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    password VARCHAR(255) NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------
-- 2. Posts Table
-- ---------------------------
CREATE TABLE posts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    content TEXT,
    media_url TEXT,
    comments_enabled BOOLEAN DEFAULT TRUE,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------
-- 3. Comments Table
-- ---------------------------
CREATE TABLE comments (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    post_id INT REFERENCES posts(id),
    comment TEXT NOT NULL,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------
-- 4. Likes Table
-- ---------------------------
CREATE TABLE likes (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    post_id INT REFERENCES posts(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, post_id) -- Prevent multiple likes by same user
);

-- ---------------------------
-- 5. Followers Table
-- ---------------------------
CREATE TABLE followers (
    id SERIAL PRIMARY KEY,
    follower_id INT REFERENCES users(id),
    followee_id INT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(follower_id, followee_id) -- Prevent duplicate follows
);

-- ---------------------------
-- Indexes (optional for faster queries)
-- ---------------------------
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_likes_post_id ON likes(post_id);
CREATE INDEX idx_followers_follower_id ON followers(follower_id);
CREATE INDEX idx_followers_followee_id ON followers(followee_id);





+------------------+     +------------------+
|      Users       |     |      Posts       |
+------------------+     +------------------+
| id (PK)          |     | id (PK)          |
| username         |     | user_id (FK)     |
| email            |     | content          |
| full_name        |     | media_url        |
| password         |     | comments_enabled |
| is_deleted       |     | is_deleted       |
| created_at       |     | created_at       |
+------------------+     +------------------+
          |                      ^
          |                      |
          |                      |
          +----<one-to-many>-----+
          (A User can have many Posts)


+------------------+     +------------------+
|     Comments     |     |      Likes       |
+------------------+     +------------------+
| id (PK)          |     | id (PK)          |
| user_id (FK)     |     | user_id (FK)     |
| post_id (FK)     |     | post_id (FK)     |
| comment          |     | created_at       |
| is_deleted       |     +------------------+
| created_at       |
+------------------+

          ^                      ^
          |                      |
          |                      |
+----<one-to-many>----+   +----<one-to-many>----+
| (Posts have many    |   | (Posts have many    |
| Comments)           |   | Likes)             |
+---------------------+   +--------------------+

          ^                      ^
          |                      |
          |                      |
+----<one-to-many>----+   +----<one-to-many>----+
| (Users make many    |   | (Users make many    |
| Comments)           |   | Likes)             |
+---------------------+   +--------------------+


+------------------+
|     Followers    |
+------------------+
| id (PK)          |
| follower_id (FK) |
| followee_id (FK) |
| created_at       |
+------------------+
          ^
          |
          |
+----<many-to-many>---+
| (Users follow many  |
| Users, and have     |
| many followers)     |
+---------------------+

