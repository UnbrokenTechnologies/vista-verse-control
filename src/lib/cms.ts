import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useSiteSettings() {
  return useQuery({
    queryKey: ["site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useNavItems() {
  return useQuery({
    queryKey: ["nav_items"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("nav_items")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useHeroSlides() {
  return useQuery({
    queryKey: ["hero_slides"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("hero_slides")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useDestinations(featuredOnly = false) {
  return useQuery({
    queryKey: ["destinations", featuredOnly],
    queryFn: async () => {
      let query = supabase
        .from("destinations")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (featuredOnly) query = query.eq("is_featured", true);
      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useDestination(slug: string) {
  return useQuery({
    queryKey: ["destination", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export type PackageFilters = {
  categorySlug?: string | undefined;
  destinationSlug?: string | undefined;
  search?: string | undefined;
  maxPrice?: number | undefined;
  featuredOnly?: boolean;
};

export function usePackages(filters: PackageFilters = {}) {
  return useQuery({
    queryKey: ["packages", filters],
    queryFn: async () => {
      let query = supabase
        .from("packages")
        .select("*, categories(name, slug), destinations(name, slug)")
        .eq("is_active", true)
        .order("display_order");
      if (filters.featuredOnly) query = query.eq("is_featured", true);
      if (filters.search) query = query.ilike("title", `%${filters.search}%`);
      if (filters.maxPrice) query = query.lte("price", filters.maxPrice);
      const { data, error } = await query;
      if (error) throw error;
      let rows = data ?? [];
      if (filters.categorySlug) {
        rows = rows.filter((row) => row.categories?.slug === filters.categorySlug);
      }
      if (filters.destinationSlug) {
        rows = rows.filter((row) => row.destinations?.slug === filters.destinationSlug);
      }
      return rows;
    },
  });
}

export function usePackage(slug: string) {
  return useQuery({
    queryKey: ["package", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("packages")
        .select("*, categories(name, slug), destinations(name, slug), itinerary_days(*)")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useOffers() {
  return useQuery({
    queryKey: ["offers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("offers")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false })
        .limit(3);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useStats() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const { data, error } = await supabase.from("stats").select("*").order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useBlogPosts(limit?: number) {
  return useQuery({
    queryKey: ["blog_posts", limit],
    queryFn: async () => {
      let query = supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      if (limit) query = query.limit(limit);
      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useFaqs() {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("is_active", true)
        .order("display_order");
      if (error) throw error;
      return data ?? [];
    },
  });
}
