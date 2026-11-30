-- Bildet für schema-pruefen.ps1 nach, was ein Supabase-Projekt schon
-- mitbringt, bevor schema.sql läuft (#121). Nur für die Prüfung, nicht für
-- den Betrieb: Dort gibt es das alles schon.
--
-- 1. Die Rollen der Datenbank-API: anon (ohne Anmeldung), authenticated
--    (angemeldet) und service_role (Server, umgeht Row Level Security). Im
--    Supabase-Image gibt es sie, in einem anderen PostgreSQL-Image legt
--    dieses Skript sie an.
-- 2. Die Standardrechte: Was postgres in public anlegt, bekommt von sich
--    aus alle Rechte für diese drei Rollen. Im Supabase-Image gilt das nur
--    in der Datenbank „postgres“, nicht in der leeren Datenbank, in die
--    schema-pruefen.ps1 einspielt.
--
-- Ohne Punkt 2 wären die Fälle zu den Rechten der Datenbank-API auch mit
-- einem Schema grün, das nichts entzieht.

DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'anon') THEN
        CREATE ROLE anon NOLOGIN;
    END IF;
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'authenticated') THEN
        CREATE ROLE authenticated NOLOGIN;
    END IF;
    IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'service_role') THEN
        CREATE ROLE service_role NOLOGIN BYPASSRLS;
    END IF;
END;
$$;

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES    TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO anon, authenticated, service_role;
