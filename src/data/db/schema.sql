-- SMPN 1 Sedati — MySQL schema
--
-- The app also creates these tables automatically on first request
-- (see src/lib/db.ts), so running this file by hand is OPTIONAL — it's
-- here for anyone who'd rather set the schema up explicitly (shared
-- hosting control panels, phpMyAdmin, CI migration steps, etc.).
--
-- Usage:
--   mysql -u root -p smpn1_sedati < db/schema.sql

CREATE DATABASE IF NOT EXISTS smpn1_sedati
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE smpn1_sedati;

CREATE TABLE IF NOT EXISTS posters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  image VARCHAR(500) NOT NULL,
  alt VARCHAR(500) NOT NULL,
  caption TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  image VARCHAR(500) NOT NULL,
  excerpt TEXT NOT NULL,
  content LONGTEXT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  author VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  image VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  href VARCHAR(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS achievements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  level VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS extracurriculars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  icon VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  schedule VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  src VARCHAR(500) NOT NULL,
  alt VARCHAR(500) NOT NULL,
  category VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
