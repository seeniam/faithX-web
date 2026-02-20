-- Create table for spiritual progress
CREATE TABLE public.spiritual_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  faith integer NOT NULL DEFAULT 50 CHECK (faith >= 0 AND faith <= 100),
  knowledge integer NOT NULL DEFAULT 50 CHECK (knowledge >= 0 AND knowledge <= 100),
  love integer NOT NULL DEFAULT 50 CHECK (love >= 0 AND love <= 100),
  communion integer NOT NULL DEFAULT 50 CHECK (communion >= 0 AND communion <= 100),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.spiritual_progress ENABLE ROW LEVEL SECURITY;

-- Users can view their own progress
CREATE POLICY "Users can view their own progress" 
ON public.spiritual_progress FOR SELECT 
USING (auth.uid() = user_id);

-- Users can insert their own progress
CREATE POLICY "Users can insert their own progress" 
ON public.spiritual_progress FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own progress
CREATE POLICY "Users can update their own progress" 
ON public.spiritual_progress FOR UPDATE 
USING (auth.uid() = user_id);