-- Portfolio tables

-- Hero (singleton)
CREATE TABLE IF NOT EXISTS hero (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  headline text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  name text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  availability_text text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE hero ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hero_public_read" ON hero FOR SELECT TO anon USING (true);

-- Hero badges
CREATE TABLE IF NOT EXISTS hero_badges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  icon_name text NOT NULL DEFAULT 'Star',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE hero_badges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "hero_badges_public_read" ON hero_badges FOR SELECT TO anon USING (true);

-- About (singleton)
CREATE TABLE IF NOT EXISTS about (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  heading text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
CREATE POLICY "about_public_read" ON about FOR SELECT TO anon USING (true);

-- About stats
CREATE TABLE IF NOT EXISTS about_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  value text NOT NULL,
  label text NOT NULL,
  icon_name text NOT NULL DEFAULT 'Star',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE about_stats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "about_stats_public_read" ON about_stats FOR SELECT TO anon USING (true);

-- Experiences
CREATE TABLE IF NOT EXISTS experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  period text NOT NULL,
  role text NOT NULL,
  company text NOT NULL,
  location text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  tasks text[] NOT NULL DEFAULT '{}',
  tags text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "experiences_public_read" ON experiences FOR SELECT TO anon USING (true);

-- Skill groups
CREATE TABLE IF NOT EXISTS skill_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  icon_name text NOT NULL DEFAULT 'Star',
  items text[] NOT NULL DEFAULT '{}',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE skill_groups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "skill_groups_public_read" ON skill_groups FOR SELECT TO anon USING (true);

-- Soft skills
CREATE TABLE IF NOT EXISTS soft_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  icon_name text NOT NULL DEFAULT 'Star',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE soft_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "soft_skills_public_read" ON soft_skills FOR SELECT TO anon USING (true);

-- Education
CREATE TABLE IF NOT EXISTS education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  period text NOT NULL,
  title text NOT NULL,
  subtitle text,
  institution text NOT NULL,
  location text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "education_public_read" ON education FOR SELECT TO anon USING (true);

-- Languages
CREATE TABLE IF NOT EXISTS languages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  language text NOT NULL,
  level text NOT NULL,
  percent int NOT NULL DEFAULT 0,
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "languages_public_read" ON languages FOR SELECT TO anon USING (true);

-- Interests
CREATE TABLE IF NOT EXISTS interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE interests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "interests_public_read" ON interests FOR SELECT TO anon USING (true);

-- Contact (singleton)
CREATE TABLE IF NOT EXISTS contact (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  heading text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  location_text text NOT NULL DEFAULT '',
  location_subtitle text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE contact ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contact_public_read" ON contact FOR SELECT TO anon USING (true);

-- Contact links
CREATE TABLE IF NOT EXISTS contact_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  href text NOT NULL,
  icon_name text NOT NULL DEFAULT 'Link',
  subtitle text NOT NULL DEFAULT '',
  external boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0
);
ALTER TABLE contact_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "contact_links_public_read" ON contact_links FOR SELECT TO anon USING (true);
