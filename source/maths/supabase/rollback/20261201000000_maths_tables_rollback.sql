-- Rollback for 20261201000000_maths_tables.sql. Removes ONLY the Maths site's tables and helper function.
-- This deletes all students' Maths progress. Physics tables, policies and the shared profile trigger are not touched.
drop table if exists public.maths_objective_progress, public.maths_section_progress, public.maths_quiz_results,
  public.maths_quiz_attempts, public.maths_bookmarks, public.maths_notes, public.maths_paper_records,
  public.maths_preferences;
drop function if exists public.maths_set_updated_at();
