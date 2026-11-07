export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          full_name: string | null;
          avatar_url: string | null;
          role: 'USER' | 'ADMIN';
          updated_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: 'USER' | 'ADMIN';
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: 'USER' | 'ADMIN';
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      ai_tools: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          category: string | null;
          status: 'STABLE' | 'BETA';
          website_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          category?: string | null;
          status?: 'STABLE' | 'BETA';
          website_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          category?: string | null;
          status?: 'STABLE' | 'BETA';
          website_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      guides: {
        Row: {
          id: string;
          tool_id: string;
          title: string;
          summary: string | null;
          difficulty_level: string | null;
          estimated_time: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          tool_id: string;
          title: string;
          summary?: string | null;
          difficulty_level?: string | null;
          estimated_time?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          tool_id?: string;
          title?: string;
          summary?: string | null;
          difficulty_level?: string | null;
          estimated_time?: number | null;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "guides_tool_id_fkey";
            columns: ["tool_id"];
            isOneToOne: false;
            referencedRelation: "ai_tools";
            referencedColumns: ["id"];
          }
        ];
      };
      guide_steps: {
        Row: {
          id: string;
          guide_id: string;
          step_number: number;
          title: string;
          content_markdown: string | null;
          code_snippet: string | null;
        };
        Insert: {
          id?: string;
          guide_id: string;
          step_number: number;
          title: string;
          content_markdown?: string | null;
          code_snippet?: string | null;
        };
        Update: {
          id?: string;
          guide_id?: string;
          step_number?: number;
          title?: string;
          content_markdown?: string | null;
          code_snippet?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "guide_steps_guide_id_fkey";
            columns: ["guide_id"];
            isOneToOne: false;
            referencedRelation: "guides";
            referencedColumns: ["id"];
          }
        ];
      };
      user_progress: {
        Row: {
          user_id: string;
          guide_id: string;
          status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
          completed_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          guide_id: string;
          status?: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
          completed_at?: string | null;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          guide_id?: string;
          status?: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
          completed_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_progress_guide_id_fkey";
            columns: ["guide_id"];
            isOneToOne: false;
            referencedRelation: "guides";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_progress_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      status_enum: 'STABLE' | 'BETA';
      progress_enum: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
