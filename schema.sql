-- 1. Enums

CREATE TYPE status_enum AS ENUM ('STABLE', 'BETA');

CREATE TYPE progress_enum AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED');



-- 2. Tables

CREATE TABLE profiles (

    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,

    username TEXT UNIQUE,

    full_name TEXT,

    avatar_url TEXT,

    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())

);



CREATE TABLE ai_tools (

    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

    name TEXT NOT NULL,

    slug TEXT UNIQUE NOT NULL,

    description TEXT,

    category TEXT,

    status status_enum DEFAULT 'STABLE',

    website_url TEXT,

    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())

);



CREATE TABLE guides (

    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

    tool_id UUID REFERENCES ai_tools(id) ON DELETE CASCADE NOT NULL,

    title TEXT NOT NULL,

    summary TEXT,

    difficulty_level TEXT,

    estimated_time INTEGER, -- minutes

    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())

);



CREATE TABLE guide_steps (

    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

    guide_id UUID REFERENCES guides(id) ON DELETE CASCADE NOT NULL,

    step_number INTEGER NOT NULL,

    title TEXT NOT NULL,

    content_markdown TEXT,

    code_snippet TEXT,

    UNIQUE(guide_id, step_number)

);



CREATE TABLE user_progress (

    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

    guide_id UUID REFERENCES guides(id) ON DELETE CASCADE NOT NULL,

    status progress_enum DEFAULT 'NOT_STARTED',

    completed_at TIMESTAMP WITH TIME ZONE,

    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),

    PRIMARY KEY (user_id, guide_id)

);



-- 3. Indexes

CREATE INDEX idx_ai_tools_slug ON ai_tools(slug);

CREATE INDEX idx_guides_tool_id ON guides(tool_id);

CREATE INDEX idx_guide_steps_guide_id ON guide_steps(guide_id);

CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);



-- 4. Triggers for updated_at

CREATE OR REPLACE FUNCTION update_updated_at_column()

RETURNS TRIGGER AS $$

BEGIN

    NEW.updated_at = now();

    RETURN NEW;

END;

$$ language 'plpgsql';



CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_user_progress_updated_at BEFORE UPDATE ON user_progress FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();



-- 5. RLS Policies

ALTER TABLE ai_tools ENABLE ROW LEVEL SECURITY;

ALTER TABLE guides ENABLE ROW LEVEL SECURITY;

ALTER TABLE guide_steps ENABLE ROW LEVEL SECURITY;

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;



CREATE POLICY "Public read access for tools" ON ai_tools FOR SELECT USING (true);

CREATE POLICY "Public read access for guides" ON guides FOR SELECT USING (true);

CREATE POLICY "Public read access for steps" ON guide_steps FOR SELECT USING (true);



CREATE POLICY "Users can view their own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can modify their own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);

