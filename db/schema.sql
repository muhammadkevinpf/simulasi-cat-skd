-- =============================================================================
-- Skema Database PostgreSQL (3NF - Normalisasi & Bebas Redundansi)
-- Proyek: Simulasi CAT SKD CPNS 2026 (KepmenPANRB No. 674 Tahun 2026)
-- =============================================================================

CREATE TABLE IF NOT EXISTS subtests (
  code VARCHAR(10) PRIMARY KEY CHECK (code IN ('TWK', 'TIU', 'TKP')),
  name VARCHAR(100) NOT NULL UNIQUE,
  scoring_type VARCHAR(10) NOT NULL CHECK (scoring_type IN ('BINARY', 'SCALE')),
  full_question_count SMALLINT NOT NULL CHECK (full_question_count > 0),
  passing_grade_full SMALLINT NOT NULL CHECK (passing_grade_full >= 0),
  max_score_full SMALLINT NOT NULL CHECK (max_score_full > 0),
  display_order SMALLINT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS question_banks (
  id SERIAL PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  difficulty VARCHAR(30) NOT NULL CHECK (difficulty IN ('STANDAR', 'MENENGAH', 'SULIT')),
  display_order SMALLINT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS topics (
  id SERIAL PRIMARY KEY,
  subtest_code VARCHAR(10) NOT NULL REFERENCES subtests(code) ON UPDATE CASCADE ON DELETE RESTRICT,
  name VARCHAR(150) NOT NULL,
  UNIQUE (subtest_code, name)
);

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  bank_id INTEGER REFERENCES question_banks(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  prompt TEXT NOT NULL,
  visual_json JSONB,
  is_svg_options BOOLEAN NOT NULL DEFAULT FALSE,
  explanation TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Migrasi idempoten jika tabel questions sudah ada dari versi sebelumnya
ALTER TABLE questions
  ADD COLUMN IF NOT EXISTS bank_id INTEGER REFERENCES question_banks(id) ON UPDATE CASCADE ON DELETE RESTRICT;

CREATE TABLE IF NOT EXISTS question_options (
  id SERIAL PRIMARY KEY,
  question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_key CHAR(1) NOT NULL CHECK (option_key IN ('A', 'B', 'C', 'D', 'E')),
  label_text TEXT,
  visual_json JSONB,
  points SMALLINT NOT NULL CHECK (points BETWEEN 0 AND 5),
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (question_id, option_key),
  CHECK (label_text IS NOT NULL OR visual_json IS NOT NULL)
);

-- Menjamin setiap soal hanya memiliki satu kunci jawaban (TWK/TIU) atau satu opsi bernilai 5 (TKP)
CREATE UNIQUE INDEX IF NOT EXISTS uq_question_options_single_correct
  ON question_options (question_id)
  WHERE is_correct = TRUE;

CREATE INDEX IF NOT EXISTS idx_topics_subtest_code ON topics (subtest_code);
CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON questions (topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_bank_id ON questions (bank_id);
CREATE INDEX IF NOT EXISTS idx_question_options_question_id ON question_options (question_id);
