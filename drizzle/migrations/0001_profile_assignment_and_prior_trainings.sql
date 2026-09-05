ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS assignment text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS igot_id text NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS public.prior_trainings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  provider text NOT NULL DEFAULT '',
  year integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.prior_trainings TO authenticated;
GRANT ALL ON public.prior_trainings TO service_role;

ALTER TABLE public.prior_trainings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own prior trainings" ON public.prior_trainings
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());
