-- ROLES
create type public.app_role as enum ('admin','staff');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile read" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "own profile write" on public.profiles for update to authenticated using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid() = id);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "read own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id);
create policy "admins manage roles" on public.user_roles for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- auto profile + first user becomes admin
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email)
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role)
  select new.id, 'admin'::public.app_role
  where not exists (select 1 from public.user_roles where role = 'admin');
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

-- SITE SETTINGS (singleton)
create table public.site_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null default 'Vantora Travels',
  tagline text,
  topbar_enabled boolean not null default true,
  topbar_message text,
  helpline text,
  whatsapp text,
  email text,
  address text,
  office_hours text,
  footer_about text,
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant all on public.site_settings to service_role;
grant insert, update, delete on public.site_settings to authenticated;
alter table public.site_settings enable row level security;
create policy "public read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "admin write settings" on public.site_settings for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger t_site_settings before update on public.site_settings for each row execute function public.touch_updated_at();

-- NAV
create table public.nav_items (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  display_order int not null default 0,
  is_active boolean not null default true
);
grant select on public.nav_items to anon, authenticated;
grant insert, update, delete on public.nav_items to authenticated;
grant all on public.nav_items to service_role;
alter table public.nav_items enable row level security;
create policy "public read nav" on public.nav_items for select to anon, authenticated using (true);
create policy "admin write nav" on public.nav_items for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- HERO SLIDES
create table public.hero_slides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  description text,
  image_url text,
  button_text text,
  button_url text,
  secondary_button_text text,
  secondary_button_url text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.hero_slides to anon, authenticated;
grant insert, update, delete on public.hero_slides to authenticated;
grant all on public.hero_slides to service_role;
alter table public.hero_slides enable row level security;
create policy "public read slides" on public.hero_slides for select to anon, authenticated using (is_active or public.has_role(auth.uid(),'admin'));
create policy "admin write slides" on public.hero_slides for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- CATEGORIES
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  image_url text,
  display_order int not null default 0,
  is_active boolean not null default true
);
grant select on public.categories to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
grant all on public.categories to service_role;
alter table public.categories enable row level security;
create policy "public read categories" on public.categories for select to anon, authenticated using (true);
create policy "admin write categories" on public.categories for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- DESTINATIONS
create table public.destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  country text,
  state text,
  destination_type text,
  short_description text,
  description text,
  image_url text,
  banner_url text,
  starting_price numeric,
  best_time text,
  ideal_duration text,
  popular_for text,
  travel_tips text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  display_order int not null default 0,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.destinations to anon, authenticated;
grant insert, update, delete on public.destinations to authenticated;
grant all on public.destinations to service_role;
alter table public.destinations enable row level security;
create policy "public read destinations" on public.destinations for select to anon, authenticated using (is_active or public.has_role(auth.uid(),'admin'));
create policy "admin write destinations" on public.destinations for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger t_destinations before update on public.destinations for each row execute function public.touch_updated_at();

-- PACKAGES
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category_id uuid references public.categories(id) on delete set null,
  destination_id uuid references public.destinations(id) on delete set null,
  summary text,
  description text,
  image_url text,
  days int not null default 1,
  nights int not null default 0,
  price numeric not null default 0,
  old_price numeric,
  rating numeric not null default 4.7,
  reviews_count int not null default 0,
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  hotels text,
  departure_cities text[] not null default '{}',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  display_order int not null default 0,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.packages to anon, authenticated;
grant insert, update, delete on public.packages to authenticated;
grant all on public.packages to service_role;
alter table public.packages enable row level security;
create policy "public read packages" on public.packages for select to anon, authenticated using (is_active or public.has_role(auth.uid(),'admin'));
create policy "admin write packages" on public.packages for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create trigger t_packages before update on public.packages for each row execute function public.touch_updated_at();

create table public.itinerary_days (
  id uuid primary key default gen_random_uuid(),
  package_id uuid not null references public.packages(id) on delete cascade,
  day_number int not null,
  title text not null,
  details text
);
grant select on public.itinerary_days to anon, authenticated;
grant insert, update, delete on public.itinerary_days to authenticated;
grant all on public.itinerary_days to service_role;
alter table public.itinerary_days enable row level security;
create policy "public read itinerary" on public.itinerary_days for select to anon, authenticated using (true);
create policy "admin write itinerary" on public.itinerary_days for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- OFFERS
create table public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  code text,
  discount_text text,
  valid_till date,
  is_active boolean not null default true,
  display_order int not null default 0
);
grant select on public.offers to anon, authenticated;
grant insert, update, delete on public.offers to authenticated;
grant all on public.offers to service_role;
alter table public.offers enable row level security;
create policy "public read offers" on public.offers for select to anon, authenticated using (is_active or public.has_role(auth.uid(),'admin'));
create policy "admin write offers" on public.offers for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- TESTIMONIALS
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  trip_name text,
  quote text not null,
  rating int not null default 5,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);
grant select on public.testimonials to anon, authenticated;
grant insert on public.testimonials to anon, authenticated;
grant update, delete on public.testimonials to authenticated;
grant all on public.testimonials to service_role;
alter table public.testimonials enable row level security;
create policy "public read approved reviews" on public.testimonials for select to anon, authenticated using (is_approved or public.has_role(auth.uid(),'admin'));
create policy "anyone submit review" on public.testimonials for insert to anon, authenticated with check (is_approved = false);
create policy "admin manage reviews" on public.testimonials for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- STATS / WHY CHOOSE US
create table public.stats (
  id uuid primary key default gen_random_uuid(),
  value text not null,
  label text not null,
  display_order int not null default 0
);
grant select on public.stats to anon, authenticated;
grant insert, update, delete on public.stats to authenticated;
grant all on public.stats to service_role;
alter table public.stats enable row level security;
create policy "public read stats" on public.stats for select to anon, authenticated using (true);
create policy "admin write stats" on public.stats for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- BLOG
create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  image_url text,
  author text,
  published_at timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
grant select on public.blog_posts to anon, authenticated;
grant insert, update, delete on public.blog_posts to authenticated;
grant all on public.blog_posts to service_role;
alter table public.blog_posts enable row level security;
create policy "public read posts" on public.blog_posts for select to anon, authenticated using (is_published or public.has_role(auth.uid(),'admin'));
create policy "admin write posts" on public.blog_posts for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- FAQS
create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  display_order int not null default 0,
  is_active boolean not null default true
);
grant select on public.faqs to anon, authenticated;
grant insert, update, delete on public.faqs to authenticated;
grant all on public.faqs to service_role;
alter table public.faqs enable row level security;
create policy "public read faqs" on public.faqs for select to anon, authenticated using (true);
create policy "admin write faqs" on public.faqs for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- ENQUIRIES
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text not null,
  destination text,
  package_id uuid references public.packages(id) on delete set null,
  travel_date date,
  travellers int,
  budget text,
  message text,
  source text not null default 'website',
  status text not null default 'new',
  admin_notes text,
  created_at timestamptz not null default now()
);
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant all on public.enquiries to service_role;
alter table public.enquiries enable row level security;
create policy "anyone submit enquiry" on public.enquiries for insert to anon, authenticated with check (true);
create policy "admin read enquiries" on public.enquiries for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin manage enquiries" on public.enquiries for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- BOOKINGS
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('VT-' || lpad((floor(random()*90000)+10000)::text, 5, '0')),
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  package_id uuid references public.packages(id) on delete set null,
  package_title text,
  travel_date date,
  travellers int not null default 1,
  amount numeric not null default 0,
  payment_status text not null default 'pending',
  status text not null default 'pending',
  notes text,
  created_at timestamptz not null default now()
);
grant insert on public.bookings to anon, authenticated;
grant select, update, delete on public.bookings to authenticated;
grant all on public.bookings to service_role;
alter table public.bookings enable row level security;
create policy "anyone request booking" on public.bookings for insert to anon, authenticated with check (status = 'pending');
create policy "admin read bookings" on public.bookings for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin manage bookings" on public.bookings for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- CONTACT
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  subject text,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;
create policy "anyone contact" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "admin manage contact" on public.contact_messages for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- NEWSLETTER
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);
grant insert on public.newsletter_subscribers to anon, authenticated;
grant select, delete on public.newsletter_subscribers to authenticated;
grant all on public.newsletter_subscribers to service_role;
alter table public.newsletter_subscribers enable row level security;
create policy "anyone subscribe" on public.newsletter_subscribers for insert to anon, authenticated with check (true);
create policy "admin manage subscribers" on public.newsletter_subscribers for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- SEED
insert into public.site_settings (company_name, tagline, topbar_message, helpline, whatsapp, email, address, office_hours, footer_about)
values ('Vantora Travels','Crafted journeys across India & beyond','Plan Your Dream Holiday With Us','+91 98200 44321','+91 98200 44321','hello@vantoratravels.in','204 Sunrise Plaza, Andheri West, Mumbai 400058','Mon–Sat, 9:30am – 7:00pm','Crafted journeys across India and the world, with honest pricing and human support.');

insert into public.nav_items (label,url,display_order) values
('Home','/',1),('Tour Packages','/packages',2),('Destinations','/destinations',3),('Offers','/offers',4),('Blog','/blog',5),('About Us','/about',6),('Contact Us','/contact',7);

insert into public.categories (name,slug,description,display_order) values
('Domestic Tour','domestic','Explore the best of India',1),
('International Tour','international','Holidays across the world',2),
('Honeymoon','honeymoon','Romantic getaways for two',3),
('Family Tour','family','Trips the whole family will love',4),
('Adventure','adventure','Treks, snow sports and more',5),
('Weekend Tour','weekend','Short breaks near you',6);

insert into public.destinations (name,slug,country,state,destination_type,short_description,description,starting_price,best_time,ideal_duration,popular_for,travel_tips,is_featured,display_order) values
('Goa','goa','India','Goa','Beach','Golden beaches, sunset cruises and Portuguese charm.','Goa pairs long golden beaches with buzzing shacks, heritage churches and spice plantations. Perfect for a relaxed 4-5 day break.',18499,'November to February','4–5 days','Beaches, nightlife, water sports','Rent a scooter for North Goa, and carry cash for beach shacks.',true,1),
('Kerala','kerala','India','Kerala','Backwaters','Backwaters, tea gardens and Ayurvedic calm.','Kerala moves slowly, in the best way — houseboats in Alleppey, misty tea estates in Munnar and quiet beaches in Kovalam.',24999,'September to March','5–7 days','Houseboats, honeymoons, Ayurveda','Book houseboats with upper-deck seating for the best views.',true,2),
('Manali','manali','India','Himachal Pradesh','Hill Station','Snow peaks, pine valleys and mountain adventure.','Manali is the base for Solang Valley snow activities, paragliding and the drive to Atal Tunnel.',14299,'December to February, April to June','4–5 days','Snow, paragliding, road trips','Carry layered woollens; roads can close after heavy snowfall.',true,3),
('Bali','bali','Indonesia',null,'Island','Rice terraces, temples and cliffside beaches.','Bali blends Ubud''s green interior with Seminyak''s beach clubs and Nusa Penida''s dramatic coastline.',48999,'April to October','6–8 days','Honeymoons, villas, surfing','Visa on arrival is available for Indian passport holders.',true,4),
('Dubai','dubai','United Arab Emirates',null,'City','Skylines, desert safaris and family attractions.','Dubai is easy, fast and family-friendly — Burj Khalifa, desert safaris, dhow cruises and theme parks.',68999,'November to March','5–6 days','Family trips, shopping, skyline views','Fridays are busy at malls; book attraction slots in advance.',false,5),
('Thailand','thailand','Thailand',null,'Beach','Islands, street food and temple towns.','From Bangkok''s markets to Phuket and Krabi''s limestone islands, Thailand is superb value.',42999,'November to March','6–7 days','Islands, nightlife, budget travel','Krabi is calmer than Phuket for couples and families.',false,6);

insert into public.stats (value,label,display_order) values
('28,000+','happy travellers hosted',1),('400+','curated itineraries',2),('4.8/5','average trip rating',3),('24×7','on-trip support desk',4);

insert into public.hero_slides (title,subtitle,description,button_text,button_url,secondary_button_text,secondary_button_url,display_order) values
('Travel that feels curated, not booked.','Crafted journeys across India & beyond','Hand-built itineraries for honeymoons, family holidays and group escapes — with honest pricing and a human on the line.','Explore packages','/packages','Talk to a travel expert','/contact',1),
('Kerala backwaters, at your pace.','Houseboats & tea gardens','Five slow days of houseboats, Munnar tea estates and Ayurvedic spa evenings.','View Kerala tours','/destinations/kerala','Get a custom quote','/contact',2),
('Snow season in Himachal is open.','Manali & Solang Valley','Paragliding, snow activities and the Atal Tunnel drive — with warm stays booked for you.','See Manali packages','/destinations/manali','Talk to an expert','/contact',3);

insert into public.offers (title,description,code,discount_text,valid_till,display_order) values
('Flat 15% off honeymoon packages this month','Use code VANTORA15 at checkout. T&C apply, valid on select destinations.','VANTORA15','15% OFF', current_date + 45,1),
('Early bird: ₹5,000 off international tours','Book 60 days in advance on Bali, Thailand and Dubai departures.','EARLY5K','₹5,000 OFF', current_date + 90,2);

insert into public.testimonials (author_name,trip_name,quote,rating,is_approved) values
('Ananya R.','Kerala Honeymoon','Our Kerala honeymoon was flawless. The team handled every transfer and even a last-minute flight change.',5,true),
('Rahul M.','Dubai Family Trip','Booked Dubai for my parents. Transparent pricing, no hidden fees, and the desert safari was a highlight.',5,true),
('Priya S.','Manali Group Tour','The Manali snow trip with our team of 12 ran perfectly. Loved the paragliding arrangement.',5,true);

insert into public.faqs (question,answer,display_order) values
('How do I book a package?','Send an enquiry or booking request from any package page. A travel expert calls you within 2 hours to confirm dates, hotels and final pricing.',1),
('Are flights included in the price?','Package inclusions are listed on each package page. Where flights are included, the tag "Flights" appears in the inclusions list.',2),
('Can packages be customised?','Yes. Every itinerary can be adjusted for dates, hotel category, meals and add-on activities.',3),
('What is the cancellation policy?','Cancellations 30+ days before departure are refunded minus booking charges. Closer dates follow supplier policy, shared in writing before payment.',4);

insert into public.blog_posts (title,slug,excerpt,content,author,is_published,published_at) values
('Best time to visit Kerala: a month-by-month guide','best-time-to-visit-kerala','Monsoon greens or dry-season houseboats? Here is how Kerala changes through the year.','September to March is the classic window: dry days, calm backwaters and comfortable hill weather in Munnar. June to August brings heavy monsoon — beautiful, green and ideal for Ayurvedic treatments, but less suited to beach days. April and May are hot on the coast but pleasant in the hills.','Vantora Travel Desk',true, now() - interval '6 days'),
('Goa in 5 days: north, south or both?','goa-in-five-days','A simple split that keeps travel time low and beach time high.','Spend the first three nights in North Goa for shacks, markets and nightlife, then move south to Palolem or Cavelossim for two quiet nights. Keep one day free for a spice plantation or the Dudhsagar falls trip.','Vantora Travel Desk',true, now() - interval '18 days'),
('Bali on a mid-range budget','bali-mid-range-budget','How to enjoy villas, Ubud and Nusa Penida without overspending.','Stay two nights in Ubud, three in Seminyak or Canggu, and book Nusa Penida as a full-day speedboat trip. Private drivers cost less than individual taxis, and most temples charge a small entry with sarong rental included.','Vantora Travel Desk',true, now() - interval '30 days');

-- Packages with category/destination lookups
insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,old_price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,is_featured,display_order)
select 'Backwaters & Munnar Escape','kerala-backwaters-munnar',
  (select id from public.categories where slug='honeymoon'),
  (select id from public.destinations where slug='kerala'),
  'Houseboat stay, tea gardens, Ayurvedic spa & private cab.',
  'Five unhurried days across Munnar''s tea estates and Alleppey''s backwaters, with a private cab throughout and a full-day houseboat cruise with all meals on board.',
  5,4,32499,36999,4.8,214,
  array['Flights','Hotels','Meals','Private cab','Houseboat cruise'],
  array['Personal expenses','Entry tickets not listed'],
  'Tea Valley Resort (Munnar), Premium deluxe houseboat (Alleppey)',
  array['Mumbai','Delhi','Bengaluru'], true, 1;

insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,old_price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,is_featured,display_order)
select 'Dubai City & Desert','dubai-city-desert',
  (select id from public.categories where slug='international'),
  (select id from public.destinations where slug='dubai'),
  '5★ stay, desert safari, skyline dinner cruise & visa.',
  'Six days of Dubai highlights: Burj Khalifa observation deck, a dune-bashing desert safari with BBQ dinner, a dhow dinner cruise at Marina and a free day for shopping or theme parks.',
  6,5,68999,74999,4.6,168,
  array['Flights','Visa','Hotels','Transfers','Desert safari'],
  array['Travel insurance','Theme park tickets'],
  'Hyatt Place Dubai / similar 5★',
  array['Mumbai','Delhi','Hyderabad','Ahmedabad'], true, 2;

insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,old_price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,is_featured,display_order)
select 'Himachal Snow Adventure','himachal-snow-adventure',
  (select id from public.categories where slug='adventure'),
  (select id from public.destinations where slug='manali'),
  'Solang valley, paragliding, cable car & snow activities.',
  'Four days built around Manali''s snow season — Solang Valley activities, a paragliding slot, Atal Tunnel drive and evenings on Mall Road.',
  4,3,19799,22499,4.9,97,
  array['Cab','Hotels','Breakfast','Activities'],
  array['Flights','Lunch and dinner'],
  'Snow Valley Resort / similar 3★',
  array['Delhi','Chandigarh'], true, 3;

insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,display_order)
select 'Goa Beach Getaway','goa-beach-getaway',
  (select id from public.categories where slug='domestic'),
  (select id from public.destinations where slug='goa'),
  'North & South Goa, sunset cruise and beachside stay.',
  'A relaxed beach break split between North Goa''s shacks and South Goa''s quieter sands, with a Mandovi sunset cruise included.',
  4,3,18499,4.7,132,
  array['Hotels','Breakfast','Airport transfers','Sunset cruise'],
  array['Flights','Water sports'],
  'Beachfront 3★ in Calangute & Cavelossim',
  array['Mumbai','Pune','Bengaluru'], 4;

insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,display_order)
select 'Bali 7-Day Escape','bali-seven-day-escape',
  (select id from public.categories where slug='international'),
  (select id from public.destinations where slug='bali'),
  'Ubud villas, Nusa Penida day trip & Seminyak beach clubs.',
  'Seven days across Ubud''s rice terraces, a speedboat day trip to Nusa Penida and beach-club evenings in Seminyak, with private driver support.',
  7,6,48999,4.8,143,
  array['Flights','Hotels','Breakfast','Private driver','Nusa Penida trip'],
  array['Visa fees','Lunch and dinner'],
  'Ubud pool villa + Seminyak 4★',
  array['Mumbai','Delhi','Chennai'], 5;

insert into public.packages (title,slug,category_id,destination_id,summary,description,days,nights,price,rating,reviews_count,inclusions,exclusions,hotels,departure_cities,display_order)
select 'Thailand Islands & Bangkok','thailand-islands-bangkok',
  (select id from public.categories where slug='family'),
  (select id from public.destinations where slug='thailand'),
  'Bangkok city tour, Phuket islands and Phi Phi cruise.',
  'Six days combining Bangkok''s markets and temples with Phuket''s beaches and a Phi Phi island speedboat cruise.',
  6,5,42999,4.5,121,
  array['Flights','Hotels','Breakfast','Island cruise','Transfers'],
  array['Visa on arrival fee','Optional shows'],
  'Bangkok 4★ + Patong 4★',
  array['Mumbai','Delhi','Kolkata'], 6;

insert into public.itinerary_days (package_id, day_number, title, details)
select p.id, d.day_number, d.title, d.details
from public.packages p
join (values
  (1,'Arrive Kochi, drive to Munnar','Airport pickup, scenic drive past waterfalls, evening free at the resort.'),
  (2,'Munnar sightseeing','Tea museum, Mattupetty dam, Echo Point and Top Station viewpoint.'),
  (3,'Munnar to Alleppey','Drive down to the backwaters and board your houseboat by afternoon.'),
  (4,'Houseboat cruise & Ayurvedic spa','Cruise through village canals, sunset on the upper deck, evening spa session.'),
  (5,'Departure','Breakfast, transfer to Kochi airport.')
) as d(day_number,title,details) on true
where p.slug = 'kerala-backwaters-munnar';
