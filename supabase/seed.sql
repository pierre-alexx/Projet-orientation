-- Seed data for development
-- This file will contain sample data for testing

-- Sample documents (will be populated with actual PDFs later)
INSERT INTO public.documents (title, description, file_path, file_size, category, tags, processed) VALUES
('Guide Orientation Lycée', 'Guide complet pour l''orientation au lycée', 'pdfs/guide-orientation-lycee.pdf', 1024000, 'orientation', ARRAY['lycée', 'orientation', 'guide'], false),
('Métiers du Numérique', 'Présentation des métiers du secteur numérique', 'pdfs/metiers-numerique.pdf', 2048000, 'métiers', ARRAY['numérique', 'métiers', 'informatique'], false),
('Formations Post-Bac', 'Guide des formations après le baccalauréat', 'pdfs/formations-post-bac.pdf', 1536000, 'formations', ARRAY['post-bac', 'formations', 'université'], false);
