CREATE TABLE subject_skill_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  state skill_state NOT NULL DEFAULT 'not_started',
  confidence_level INTEGER NOT NULL DEFAULT 0
    CHECK (confidence_level >= 0 AND confidence_level <= 100),
  last_practiced_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(skill_id, user_id)
);

CREATE TRIGGER subject_skill_progress_updated_at
  BEFORE UPDATE ON subject_skill_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
