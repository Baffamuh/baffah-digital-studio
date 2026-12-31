export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      admin_invites: {
        Row: {
          created_at: string;
          email: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
        };
        Update: {
          created_at?: string;
          email?: string;
        };
        Relationships: [];
      };
      admin_profiles: {
        Row: {
          created_at: string;
          full_name: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          full_name?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          full_name?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          body: string;
          cover_image_path: string | null;
          excerpt: string;
          id: string;
          published: boolean;
          published_at: string;
          slug: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          body?: string;
          cover_image_path?: string | null;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string;
          slug: string;
          title: string;
        };
        Update: {
          body?: string;
          cover_image_path?: string | null;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string;
          slug?: string;
          title?: string;
        };
        Relationships: [];
      };
      enquiries: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          phone: string;
          service: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          phone?: string;
          service?: string;
          status?: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          phone?: string;
          service?: string;
          status?: string;
        };
        Relationships: [];
      };
      faqs: {
        Row: {
          answer: string;
          id: string;
          published: boolean;
          question: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          answer: string;
          id?: string;
          published?: boolean;
          question: string;
          sort_order?: number;
        };
        Update: {
          answer?: string;
          id?: string;
          published?: boolean;
          question?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      pages: {
        Row: {
          intro: string;
          published: boolean;
          sections: NonNullable<Json>;
          slug: string;
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          intro?: string;
          published?: boolean;
          sections?: NonNullable<Json>;
          slug: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          intro?: string;
          published?: boolean;
          sections?: NonNullable<Json>;
          slug?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      pricing_plans: {
        Row: {
          description: string;
          features: string[];
          id: string;
          name: string;
          price_label: string;
          published: boolean;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          description?: string;
          features?: string[];
          id?: string;
          name: string;
          price_label?: string;
          published?: boolean;
          sort_order?: number;
        };
        Update: {
          description?: string;
          features?: string[];
          id?: string;
          name?: string;
          price_label?: string;
          published?: boolean;
          sort_order?: number;
        };
        Relationships: [];
      };
      products: {
        Row: {
          created_at: string;
          id: string;
          image_path: string | null;
          name: string;
          published: boolean;
          sort_order: number;
          summary: string;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          image_path?: string | null;
          name: string;
          published?: boolean;
          sort_order?: number;
          summary?: string;
          url?: string | null;
        };
        Update: {
          created_at?: string;
          id?: string;
          image_path?: string | null;
          name?: string;
          published?: boolean;
          sort_order?: number;
          summary?: string;
          url?: string | null;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          created_at: string;
          for_sale: boolean;
          id: string;
          image_path: string | null;
          price_label: string;
          published: boolean;
          sort_order: number;
          summary: string;
          title: string;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          for_sale?: boolean;
          id?: string;
          image_path?: string | null;
          price_label?: string;
          published?: boolean;
          sort_order?: number;
          summary?: string;
          title: string;
          url?: string | null;
        };
        Update: {
          created_at?: string;
          for_sale?: boolean;
          id?: string;
          image_path?: string | null;
          price_label?: string;
          published?: boolean;
          sort_order?: number;
          summary?: string;
          title?: string;
          url?: string | null;
        };
        Relationships: [];
      };
      services: {
        Row: {
          description: string;
          icon: string;
          id: string;
          published: boolean;
          slug: string;
          sort_order: number;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          description: string;
          icon?: string;
          id?: string;
          published?: boolean;
          slug: string;
          sort_order?: number;
          title: string;
        };
        Update: {
          description?: string;
          icon?: string;
          id?: string;
          published?: boolean;
          slug?: string;
          sort_order?: number;
          title?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          address: string;
          contact_email: string;
          content: NonNullable<Json>;
          id: boolean;
          phone: string;
          updated_at: string;
          whatsapp: string;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          contact_email?: string;
          content?: NonNullable<Json>;
          id?: boolean;
          phone?: string;
          updated_at?: string;
          whatsapp?: string;
        };
        Update: {
          address?: string;
          contact_email?: string;
          content?: NonNullable<Json>;
          id?: boolean;
          phone?: string;
          updated_at?: string;
          whatsapp?: string;
        };
        Relationships: [];
      };
      team_members: {
        Row: {
          bio: string;
          created_at: string;
          id: string;
          image_path: string | null;
          name: string;
          published: boolean;
          role_title: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          bio?: string;
          created_at?: string;
          id?: string;
          image_path?: string | null;
          name: string;
          published?: boolean;
          role_title?: string;
          sort_order?: number;
        };
        Update: {
          bio?: string;
          created_at?: string;
          id?: string;
          image_path?: string | null;
          name?: string;
          published?: boolean;
          role_title?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          author_detail: string;
          author_name: string;
          created_at: string;
          id: string;
          image_path: string | null;
          published: boolean;
          quote: string;
          sort_order: number;
        };
        ComputedFields: never;
        Insert: {
          author_detail?: string;
          author_name: string;
          created_at?: string;
          id?: string;
          image_path?: string | null;
          published?: boolean;
          quote: string;
          sort_order?: number;
        };
        Update: {
          author_detail?: string;
          author_name?: string;
          created_at?: string;
          id?: string;
          image_path?: string | null;
          published?: boolean;
          quote?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const;
