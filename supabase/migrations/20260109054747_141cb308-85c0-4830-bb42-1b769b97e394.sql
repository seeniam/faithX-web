-- Create table for user streaks
CREATE TABLE public.user_streaks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  current_streak integer NOT NULL DEFAULT 0,
  longest_streak integer NOT NULL DEFAULT 0,
  last_activity_date date,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.user_streaks ENABLE ROW LEVEL SECURITY;

-- Users can view their own streak
CREATE POLICY "Users can view their own streak" 
ON public.user_streaks FOR SELECT 
USING (auth.uid() = user_id);

-- Users can insert their own streak
CREATE POLICY "Users can insert their own streak" 
ON public.user_streaks FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own streak
CREATE POLICY "Users can update their own streak" 
ON public.user_streaks FOR UPDATE 
USING (auth.uid() = user_id);

-- Function to update streak when user does an activity
CREATE OR REPLACE FUNCTION public.update_user_streak(_user_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _last_activity date;
  _current_streak integer;
  _longest_streak integer;
BEGIN
  -- Get current streak data
  SELECT last_activity_date, current_streak, longest_streak 
  INTO _last_activity, _current_streak, _longest_streak
  FROM public.user_streaks WHERE user_id = _user_id;
  
  -- If no record exists, create one
  IF NOT FOUND THEN
    INSERT INTO public.user_streaks (user_id, current_streak, longest_streak, last_activity_date)
    VALUES (_user_id, 1, 1, CURRENT_DATE);
    RETURN;
  END IF;
  
  -- If already updated today, do nothing
  IF _last_activity = CURRENT_DATE THEN
    RETURN;
  END IF;
  
  -- If last activity was yesterday, increment streak
  IF _last_activity = CURRENT_DATE - INTERVAL '1 day' THEN
    _current_streak := _current_streak + 1;
  ELSE
    -- Streak broken, reset to 1
    _current_streak := 1;
  END IF;
  
  -- Update longest streak if needed
  IF _current_streak > _longest_streak THEN
    _longest_streak := _current_streak;
  END IF;
  
  -- Update the record
  UPDATE public.user_streaks 
  SET current_streak = _current_streak,
      longest_streak = _longest_streak,
      last_activity_date = CURRENT_DATE,
      updated_at = now()
  WHERE user_id = _user_id;
END;
$$;