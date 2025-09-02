-- Users table
create table users (
  id uuid primary key default uuid_generate_v4(),
  firebase_uid text unique,
  email text,
  name text,
  created_at timestamp default now()
);

-- Questionnaire table
create table questionnaire (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  age int,
  bmi float,
  diet text,
  physical_activity text,
  smoking_alcohol text,
  family_history text,
  submitted_at timestamp default now()
);

-- Risk Scores table
create table risk_scores (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  score int,
  risk_level text,
  details jsonb,
  created_at timestamp default now()
);
