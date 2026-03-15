-- Indexes for common query patterns

-- Subjects
CREATE INDEX idx_subjects_user_id ON subjects(user_id);
CREATE INDEX idx_subjects_created_at ON subjects(created_at DESC);

-- Resources
CREATE INDEX idx_resources_subject_id ON resources(subject_id);
CREATE INDEX idx_resources_user_id ON resources(user_id);

-- Skills
CREATE INDEX idx_skills_subject_id ON skills(subject_id);

-- Skill Progress
CREATE INDEX idx_skill_progress_skill_id ON subject_skill_progress(skill_id);
CREATE INDEX idx_skill_progress_user_id ON subject_skill_progress(user_id);

-- Study Sessions
CREATE INDEX idx_sessions_user_id ON study_sessions(user_id);
CREATE INDEX idx_sessions_subject_id ON study_sessions(subject_id);
CREATE INDEX idx_sessions_status ON study_sessions(status);
CREATE INDEX idx_sessions_started_at ON study_sessions(started_at DESC);

-- Notes
CREATE INDEX idx_notes_user_id ON notes(user_id);
CREATE INDEX idx_notes_subject_id ON notes(subject_id);
CREATE INDEX idx_notes_session_id ON notes(session_id);
CREATE INDEX idx_notes_created_at ON notes(created_at DESC);

-- Review Items
CREATE INDEX idx_review_items_user_id ON review_items(user_id);
CREATE INDEX idx_review_items_subject_id ON review_items(subject_id);
CREATE INDEX idx_review_items_resolved ON review_items(is_resolved, due_date);
