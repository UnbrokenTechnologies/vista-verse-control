export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          author: string | null
          content: string | null
          created_at: string
          excerpt: string | null
          id: string
          image_url: string | null
          is_published: boolean
          published_at: string | null
          slug: string
          title: string
        }
        Insert: {
          author?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          slug: string
          title: string
        }
        Update: {
          author?: string | null
          content?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          slug?: string
          title?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          amount: number
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string
          id: string
          notes: string | null
          package_id: string | null
          package_title: string | null
          payment_status: string
          reference: string
          status: string
          travel_date: string | null
          travellers: number
        }
        Insert: {
          amount?: number
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone: string
          id?: string
          notes?: string | null
          package_id?: string | null
          package_title?: string | null
          payment_status?: string
          reference?: string
          status?: string
          travel_date?: string | null
          travellers?: number
        }
        Update: {
          amount?: number
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string
          id?: string
          notes?: string | null
          package_id?: string | null
          package_title?: string | null
          payment_status?: string
          reference?: string
          status?: string
          travel_date?: string | null
          travellers?: number
        }
        Relationships: [
          {
            foreignKeyName: "bookings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          description: string | null
          display_order: number
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          slug: string
        }
        Insert: {
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          slug: string
        }
        Update: {
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          slug?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_read: boolean
          message: string
          name: string
          phone: string | null
          subject: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_read?: boolean
          message: string
          name: string
          phone?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_read?: boolean
          message?: string
          name?: string
          phone?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      destinations: {
        Row: {
          banner_url: string | null
          best_time: string | null
          country: string | null
          created_at: string
          description: string | null
          destination_type: string | null
          display_order: number
          id: string
          ideal_duration: string | null
          image_url: string | null
          is_active: boolean
          is_featured: boolean
          meta_description: string | null
          meta_title: string | null
          name: string
          popular_for: string | null
          short_description: string | null
          slug: string
          starting_price: number | null
          state: string | null
          travel_tips: string | null
          updated_at: string
        }
        Insert: {
          banner_url?: string | null
          best_time?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          destination_type?: string | null
          display_order?: number
          id?: string
          ideal_duration?: string | null
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          meta_description?: string | null
          meta_title?: string | null
          name: string
          popular_for?: string | null
          short_description?: string | null
          slug: string
          starting_price?: number | null
          state?: string | null
          travel_tips?: string | null
          updated_at?: string
        }
        Update: {
          banner_url?: string | null
          best_time?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          destination_type?: string | null
          display_order?: number
          id?: string
          ideal_duration?: string | null
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          popular_for?: string | null
          short_description?: string | null
          slug?: string
          starting_price?: number | null
          state?: string | null
          travel_tips?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          admin_notes: string | null
          budget: string | null
          created_at: string
          destination: string | null
          email: string | null
          id: string
          message: string | null
          name: string
          package_id: string | null
          phone: string
          source: string
          status: string
          travel_date: string | null
          travellers: number | null
        }
        Insert: {
          admin_notes?: string | null
          budget?: string | null
          created_at?: string
          destination?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name: string
          package_id?: string | null
          phone: string
          source?: string
          status?: string
          travel_date?: string | null
          travellers?: number | null
        }
        Update: {
          admin_notes?: string | null
          budget?: string | null
          created_at?: string
          destination?: string | null
          email?: string | null
          id?: string
          message?: string | null
          name?: string
          package_id?: string | null
          phone?: string
          source?: string
          status?: string
          travel_date?: string | null
          travellers?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "enquiries_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer: string
          display_order: number
          id: string
          is_active: boolean
          question: string
        }
        Insert: {
          answer: string
          display_order?: number
          id?: string
          is_active?: boolean
          question: string
        }
        Update: {
          answer?: string
          display_order?: number
          id?: string
          is_active?: boolean
          question?: string
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          button_text: string | null
          button_url: string | null
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string | null
          is_active: boolean
          secondary_button_text: string | null
          secondary_button_url: string | null
          subtitle: string | null
          title: string
        }
        Insert: {
          button_text?: string | null
          button_url?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          secondary_button_text?: string | null
          secondary_button_url?: string | null
          subtitle?: string | null
          title: string
        }
        Update: {
          button_text?: string | null
          button_url?: string | null
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          secondary_button_text?: string | null
          secondary_button_url?: string | null
          subtitle?: string | null
          title?: string
        }
        Relationships: []
      }
      itinerary_days: {
        Row: {
          day_number: number
          details: string | null
          id: string
          package_id: string
          title: string
        }
        Insert: {
          day_number: number
          details?: string | null
          id?: string
          package_id: string
          title: string
        }
        Update: {
          day_number?: number
          details?: string | null
          id?: string
          package_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "itinerary_days_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      nav_items: {
        Row: {
          display_order: number
          id: string
          is_active: boolean
          label: string
          url: string
        }
        Insert: {
          display_order?: number
          id?: string
          is_active?: boolean
          label: string
          url: string
        }
        Update: {
          display_order?: number
          id?: string
          is_active?: boolean
          label?: string
          url?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      offers: {
        Row: {
          code: string | null
          description: string | null
          discount_text: string | null
          display_order: number
          id: string
          is_active: boolean
          title: string
          valid_till: string | null
        }
        Insert: {
          code?: string | null
          description?: string | null
          discount_text?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          title: string
          valid_till?: string | null
        }
        Update: {
          code?: string | null
          description?: string | null
          discount_text?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          title?: string
          valid_till?: string | null
        }
        Relationships: []
      }
      packages: {
        Row: {
          category_id: string | null
          created_at: string
          days: number
          departure_cities: string[]
          description: string | null
          destination_id: string | null
          display_order: number
          exclusions: string[]
          hotels: string | null
          id: string
          image_url: string | null
          inclusions: string[]
          is_active: boolean
          is_featured: boolean
          meta_description: string | null
          meta_title: string | null
          nights: number
          old_price: number | null
          price: number
          rating: number
          reviews_count: number
          slug: string
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          days?: number
          departure_cities?: string[]
          description?: string | null
          destination_id?: string | null
          display_order?: number
          exclusions?: string[]
          hotels?: string | null
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          is_featured?: boolean
          meta_description?: string | null
          meta_title?: string | null
          nights?: number
          old_price?: number | null
          price?: number
          rating?: number
          reviews_count?: number
          slug: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          days?: number
          departure_cities?: string[]
          description?: string | null
          destination_id?: string | null
          display_order?: number
          exclusions?: string[]
          hotels?: string | null
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          is_featured?: boolean
          meta_description?: string | null
          meta_title?: string | null
          nights?: number
          old_price?: number | null
          price?: number
          rating?: number
          reviews_count?: number
          slug?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "packages_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "packages_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          address: string | null
          cin_number: string | null
          city: string | null
          company_name: string
          country: string | null
          email: string | null
          favicon_url: string | null
          footer_about: string | null
          gst_number: string | null
          helpline: string | null
          id: string
          legal_name: string | null
          logo_url: string | null
          map_embed_url: string | null
          map_link: string | null
          office_hours: string | null
          pan_number: string | null
          postal_code: string | null
          secondary_email: string | null
          secondary_phone: string | null
          state: string | null
          tagline: string | null
          topbar_enabled: boolean
          topbar_message: string | null
          updated_at: string
          website_url: string | null
          whatsapp: string | null
        }
        Insert: {
          address?: string | null
          cin_number?: string | null
          city?: string | null
          company_name?: string
          country?: string | null
          email?: string | null
          favicon_url?: string | null
          footer_about?: string | null
          gst_number?: string | null
          helpline?: string | null
          id?: string
          legal_name?: string | null
          logo_url?: string | null
          map_embed_url?: string | null
          map_link?: string | null
          office_hours?: string | null
          pan_number?: string | null
          postal_code?: string | null
          secondary_email?: string | null
          secondary_phone?: string | null
          state?: string | null
          tagline?: string | null
          topbar_enabled?: boolean
          topbar_message?: string | null
          updated_at?: string
          website_url?: string | null
          whatsapp?: string | null
        }
        Update: {
          address?: string | null
          cin_number?: string | null
          city?: string | null
          company_name?: string
          country?: string | null
          email?: string | null
          favicon_url?: string | null
          footer_about?: string | null
          gst_number?: string | null
          helpline?: string | null
          id?: string
          legal_name?: string | null
          logo_url?: string | null
          map_embed_url?: string | null
          map_link?: string | null
          office_hours?: string | null
          pan_number?: string | null
          postal_code?: string | null
          secondary_email?: string | null
          secondary_phone?: string | null
          state?: string | null
          tagline?: string | null
          topbar_enabled?: boolean
          topbar_message?: string | null
          updated_at?: string
          website_url?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      stats: {
        Row: {
          display_order: number
          id: string
          label: string
          value: string
        }
        Insert: {
          display_order?: number
          id?: string
          label: string
          value: string
        }
        Update: {
          display_order?: number
          id?: string
          label?: string
          value?: string
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_name: string
          created_at: string
          id: string
          is_approved: boolean
          quote: string
          rating: number
          trip_name: string | null
        }
        Insert: {
          author_name: string
          created_at?: string
          id?: string
          is_approved?: boolean
          quote: string
          rating?: number
          trip_name?: string | null
        }
        Update: {
          author_name?: string
          created_at?: string
          id?: string
          is_approved?: boolean
          quote?: string
          rating?: number
          trip_name?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff"],
    },
  },
} as const
