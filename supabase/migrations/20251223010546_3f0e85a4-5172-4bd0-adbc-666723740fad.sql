-- Drop existing problematic policies
DROP POLICY IF EXISTS "Users can view groups they are members of" ON public.groups;
DROP POLICY IF EXISTS "Users can view members of their groups" ON public.group_members;
DROP POLICY IF EXISTS "Users can view messages in their groups" ON public.group_messages;
DROP POLICY IF EXISTS "Users can send messages to their groups" ON public.group_messages;

-- Create a security definer function to check group membership
CREATE OR REPLACE FUNCTION public.is_group_member(_user_id uuid, _group_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.group_members
    WHERE user_id = _user_id
      AND group_id = _group_id
  )
$$;

-- Create a security definer function to get user's group ids
CREATE OR REPLACE FUNCTION public.get_user_group_ids(_user_id uuid)
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT group_id
  FROM public.group_members
  WHERE user_id = _user_id
$$;

-- Recreate groups policy using the function
CREATE POLICY "Users can view groups they are members of" 
ON public.groups FOR SELECT 
USING (
  id IN (SELECT public.get_user_group_ids(auth.uid()))
  OR owner_id = auth.uid()
);

-- Recreate group_members policy using the function
CREATE POLICY "Users can view members of their groups" 
ON public.group_members FOR SELECT 
USING (
  group_id IN (SELECT public.get_user_group_ids(auth.uid()))
);

-- Recreate group_messages policies using the function
CREATE POLICY "Users can view messages in their groups" 
ON public.group_messages FOR SELECT 
USING (
  public.is_group_member(auth.uid(), group_id)
);

CREATE POLICY "Users can send messages to their groups" 
ON public.group_messages FOR INSERT 
WITH CHECK (
  auth.uid() = user_id AND
  public.is_group_member(auth.uid(), group_id)
);