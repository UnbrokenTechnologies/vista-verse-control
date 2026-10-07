ALTER TABLE public.site_settings
 ADD COLUMN logo_url text,
 ADD COLUMN favicon_url text,
 ADD COLUMN secondary_phone text,
 ADD COLUMN secondary_email text,
 ADD COLUMN legal_name text,
 ADD COLUMN website_url text,
 ADD COLUMN gst_number text,
 ADD COLUMN cin_number text,
 ADD COLUMN pan_number text,
 ADD COLUMN map_embed_url text,
 ADD COLUMN map_link text,
 ADD COLUMN city text,
 ADD COLUMN state text,
 ADD COLUMN postal_code text,
 ADD COLUMN country text;
CREATE POLICY "Read company branding" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'company-assets');
CREATE POLICY "Admins upload company branding" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'company-assets' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update company branding" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'company-assets' AND public.has_role(auth.uid(), 'admin')) WITH CHECK (bucket_id = 'company-assets' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete company branding" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'company-assets' AND public.has_role(auth.uid(), 'admin'));