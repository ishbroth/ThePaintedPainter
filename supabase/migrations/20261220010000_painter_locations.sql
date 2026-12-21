-- Several locations under one painter login.
--
-- Each extra location is its own `painters` row (own address, ZIP, phone, license, calendar, jobs, map pin, reviews and rating) that shares the
-- login (user_id) of the first one. `parent_painter_id` points from a location to the account's first row; the first row has it NULL.
-- A new location starts as a pending application and is approved by the owner exactly like a new painter (admin-painter-review).

ALTER TABLE painters
  ADD COLUMN IF NOT EXISTS parent_painter_id UUID REFERENCES painters(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS location_name TEXT;

-- one FIRST row per login; any number of locations under it
DROP INDEX IF EXISTS idx_painters_user_id_unique;
CREATE UNIQUE INDEX IF NOT EXISTS idx_painters_user_id_unique
  ON painters(user_id) WHERE user_id IS NOT NULL AND parent_painter_id IS NULL;
CREATE INDEX IF NOT EXISTS idx_painters_parent ON painters(parent_painter_id) WHERE parent_painter_id IS NOT NULL;

-- a painter may rename a location, but never re-parent one
CREATE OR REPLACE FUNCTION protect_painter_parent()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF current_user IN ('authenticated', 'anon') AND NEW.parent_painter_id IS DISTINCT FROM OLD.parent_painter_id THEN
    RAISE EXCEPTION 'these fields cannot be modified directly';
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS trg_protect_painter_parent ON painters;
CREATE TRIGGER trg_protect_painter_parent BEFORE UPDATE ON painters FOR EACH ROW EXECUTE FUNCTION protect_painter_parent();

-- Reviews belong to a location. reviews.painter_id (the login) stays as it was; painter_row_id says which painters row the job was done by.
ALTER TABLE reviews ADD COLUMN IF NOT EXISTS painter_row_id UUID REFERENCES painters(id) ON DELETE CASCADE;
UPDATE reviews r SET painter_row_id = p.id
  FROM painters p
 WHERE p.user_id = r.painter_id AND p.parent_painter_id IS NULL AND r.painter_row_id IS NULL;
CREATE INDEX IF NOT EXISTS idx_reviews_painter_row ON reviews(painter_row_id);

CREATE OR REPLACE VIEW painter_ratings AS
SELECT
  p.id AS painter_id,
  COUNT(r.id)::int AS review_count,
  COALESCE(ROUND(AVG(r.rating)::numeric, 1), 0) AS avg_rating
FROM painters p
LEFT JOIN reviews r ON r.painter_row_id = p.id
GROUP BY p.id;
GRANT SELECT ON painter_ratings TO anon, authenticated;

-- A review written without saying which location (seed data, older code paths) belongs to the login's first location.
CREATE OR REPLACE FUNCTION reviews_default_painter_row()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.painter_row_id IS NULL THEN
    SELECT id INTO NEW.painter_row_id FROM painters WHERE user_id = NEW.painter_id AND parent_painter_id IS NULL LIMIT 1;
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS trg_reviews_default_painter_row ON reviews;
CREATE TRIGGER trg_reviews_default_painter_row BEFORE INSERT ON reviews FOR EACH ROW EXECUTE FUNCTION reviews_default_painter_row();
