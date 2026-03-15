-- Fomuse enum types

CREATE TYPE resource_type AS ENUM (
  'youtube_video',
  'youtube_playlist',
  'course',
  'article',
  'documentation',
  'pdf',
  'book',
  'tutorial',
  'other'
);

CREATE TYPE skill_state AS ENUM (
  'not_started',
  'exposed',
  'practicing',
  'shaky',
  'confident',
  'needs_review'
);

CREATE TYPE session_status AS ENUM (
  'in_progress',
  'completed',
  'abandoned'
);

CREATE TYPE note_type AS ENUM (
  'general',
  'confusion',
  'insight',
  'question',
  'takeaway'
);
