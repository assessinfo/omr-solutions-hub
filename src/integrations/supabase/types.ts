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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      blog_posts: {
        Row: {
          brand_id: string
          content_html: string
          excerpt: string
          featured_image: string | null
          id: string
          meta_description: string
          meta_title: string
          published_at: string
          slug: string
          source_sent_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          brand_id: string
          content_html: string
          excerpt: string
          featured_image?: string | null
          id: string
          meta_description: string
          meta_title: string
          published_at: string
          slug: string
          source_sent_at: string
          title: string
        }
        Update: {
          brand_id?: string
          content_html?: string
          excerpt?: string
          featured_image?: string | null
          id?: string
          meta_description?: string
          meta_title?: string
          published_at?: string
          slug?: string
          source_sent_at?: string
          title?: string
        }
        Relationships: []
      }
      brochure_requests: {
        Row: {
          brochure: string
          created_at: string
          email: string
          id: string
          name: string
          organisation: string | null
          page_path: string | null
          phone: string
        }
        ComputedFields: never
        Insert: {
          brochure: string
          created_at?: string
          email: string
          id?: string
          name: string
          organisation?: string | null
          page_path?: string | null
          phone: string
        }
        Update: {
          brochure?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          organisation?: string | null
          page_path?: string | null
          phone?: string
        }
        Relationships: []
      }
      demo_bookings: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          page_path: string | null
          phone: string
          preferred_at: string
          product: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          page_path?: string | null
          phone: string
          preferred_at: string
          product?: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          page_path?: string | null
          phone?: string
          preferred_at?: string
          product?: string
          status?: string
        }
        Relationships: []
      }
      holo_webhook_events: {
        Row: {
          article_id: string
          delivery_id: string
          event: string
          is_test: boolean
          received_at: string
        }
        ComputedFields: never
        Insert: {
          article_id: string
          delivery_id: string
          event: string
          is_test?: boolean
          received_at?: string
        }
        Update: {
          article_id?: string
          delivery_id?: string
          event?: string
          is_test?: boolean
          received_at?: string
        }
        Relationships: []
      }
      partner_applications: {
        Row: {
          business_website: string | null
          company: string
          created_at: string
          email: string
          id: string
          interests: string[]
          location: string
          message: string | null
          name: string
          partner_type: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          business_website?: string | null
          company: string
          created_at?: string
          email: string
          id?: string
          interests: string[]
          location: string
          message?: string | null
          name: string
          partner_type: string
          phone: string
        }
        Update: {
          business_website?: string | null
          company?: string
          created_at?: string
          email?: string
          id?: string
          interests?: string[]
          location?: string
          message?: string | null
          name?: string
          partner_type?: string
          phone?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_holo_article: { Args: { p_payload: Json }; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
