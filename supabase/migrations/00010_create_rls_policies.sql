-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE subject_skill_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE review_items ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only access their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Subjects
CREATE POLICY "Users can view own subjects"
  ON subjects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own subjects"
  ON subjects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own subjects"
  ON subjects FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own subjects"
  ON subjects FOR DELETE USING (auth.uid() = user_id);

-- Resources
CREATE POLICY "Users can view own resources"
  ON resources FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own resources"
  ON resources FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own resources"
  ON resources FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own resources"
  ON resources FOR DELETE USING (auth.uid() = user_id);

-- Skills
CREATE POLICY "Users can view own skills"
  ON skills FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own skills"
  ON skills FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own skills"
  ON skills FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own skills"
  ON skills FOR DELETE USING (auth.uid() = user_id);

-- Skill Progress
CREATE POLICY "Users can view own skill progress"
  ON subject_skill_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own skill progress"
  ON subject_skill_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own skill progress"
  ON subject_skill_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own skill progress"
  ON subject_skill_progress FOR DELETE USING (auth.uid() = user_id);

-- Study Sessions
CREATE POLICY "Users can view own sessions"
  ON study_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own sessions"
  ON study_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own sessions"
  ON study_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own sessions"
  ON study_sessions FOR DELETE USING (auth.uid() = user_id);

-- Notes
CREATE POLICY "Users can view own notes"
  ON notes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own notes"
  ON notes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own notes"
  ON notes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own notes"
  ON notes FOR DELETE USING (auth.uid() = user_id);

-- Review Items
CREATE POLICY "Users can view own review items"
  ON review_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own review items"
  ON review_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own review items"
  ON review_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own review items"
  ON review_items FOR DELETE USING (auth.uid() = user_id);
