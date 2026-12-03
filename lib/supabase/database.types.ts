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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      access_codes: {
        Row: {
          code: string
          company_id: string | null
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          metadata: Json | null
          role_to_assign: Database["public"]["Enums"]["user_role"] | null
          used_at: string | null
          uses_remaining: number | null
        }
        Insert: {
          code: string
          company_id?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          role_to_assign?: Database["public"]["Enums"]["user_role"] | null
          used_at?: string | null
          uses_remaining?: number | null
        }
        Update: {
          code?: string
          company_id?: string | null
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          metadata?: Json | null
          role_to_assign?: Database["public"]["Enums"]["user_role"] | null
          used_at?: string | null
          uses_remaining?: number | null
        }
        Relationships: []
      }
      accounts_payable: {
        Row: {
          amount_due: number
          amount_outstanding: number
          amount_paid: number | null
          bill_date: string
          bill_number: string
          created_at: string | null
          currency: string | null
          due_date: string
          id: string
          last_payment_date: string | null
          org_id: string
          status: string | null
          updated_at: string | null
          vendor_email: string | null
          vendor_name: string
        }
        Insert: {
          amount_due: number
          amount_outstanding: number
          amount_paid?: number | null
          bill_date: string
          bill_number: string
          created_at?: string | null
          currency?: string | null
          due_date: string
          id?: string
          last_payment_date?: string | null
          org_id: string
          status?: string | null
          updated_at?: string | null
          vendor_email?: string | null
          vendor_name: string
        }
        Update: {
          amount_due?: number
          amount_outstanding?: number
          amount_paid?: number | null
          bill_date?: string
          bill_number?: string
          created_at?: string | null
          currency?: string | null
          due_date?: string
          id?: string
          last_payment_date?: string | null
          org_id?: string
          status?: string | null
          updated_at?: string | null
          vendor_email?: string | null
          vendor_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounts_payable_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_payable_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      accounts_receivable: {
        Row: {
          amount_due: number
          amount_outstanding: number
          amount_paid: number | null
          created_at: string | null
          currency: string | null
          customer_email: string | null
          customer_name: string
          due_date: string
          id: string
          invoice_date: string
          invoice_number: string
          last_payment_date: string | null
          org_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          amount_due: number
          amount_outstanding: number
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          customer_email?: string | null
          customer_name: string
          due_date: string
          id?: string
          invoice_date: string
          invoice_number: string
          last_payment_date?: string | null
          org_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          amount_due?: number
          amount_outstanding?: number
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          customer_email?: string | null
          customer_name?: string
          due_date?: string
          id?: string
          invoice_date?: string
          invoice_number?: string
          last_payment_date?: string | null
          org_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "accounts_receivable_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_receivable_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_feed: {
        Row: {
          activity_type: string
          created_at: string | null
          data: Json | null
          id: string
          target_id: string | null
          target_type: string | null
          user_id: string
        }
        Insert: {
          activity_type: string
          created_at?: string | null
          data?: Json | null
          id?: string
          target_id?: string | null
          target_type?: string | null
          user_id: string
        }
        Update: {
          activity_type?: string
          created_at?: string | null
          data?: Json | null
          id?: string
          target_id?: string | null
          target_type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          company_id: string | null
          created_at: string | null
          description: string
          id: string
          metadata: Json | null
          priority: string | null
          project_id: string | null
          project_name: string | null
          status: string | null
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          company_id?: string | null
          created_at?: string | null
          description: string
          id?: string
          metadata?: Json | null
          priority?: string | null
          project_id?: string | null
          project_name?: string | null
          status?: string | null
          title: string
          type: string
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string | null
          description?: string
          id?: string
          metadata?: Json | null
          priority?: string | null
          project_id?: string | null
          project_name?: string | null
          status?: string | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_tasks: {
        Row: {
          agent_id: string
          completed_at: string | null
          created_at: string | null
          created_by: string | null
          cron_expression: string | null
          description: string | null
          error_message: string | null
          execution_time: number | null
          id: string
          input_data: Json | null
          max_retries: number | null
          name: string
          output_data: Json | null
          priority: number | null
          retry_count: number | null
          schedule_type: string | null
          scheduled_for: string | null
          started_at: string | null
          status: string | null
          task_config: Json | null
          task_type: string
          updated_at: string | null
        }
        Insert: {
          agent_id: string
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          description?: string | null
          error_message?: string | null
          execution_time?: number | null
          id?: string
          input_data?: Json | null
          max_retries?: number | null
          name: string
          output_data?: Json | null
          priority?: number | null
          retry_count?: number | null
          schedule_type?: string | null
          scheduled_for?: string | null
          started_at?: string | null
          status?: string | null
          task_config?: Json | null
          task_type: string
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          description?: string | null
          error_message?: string | null
          execution_time?: number | null
          id?: string
          input_data?: Json | null
          max_retries?: number | null
          name?: string
          output_data?: Json | null
          priority?: number | null
          retry_count?: number | null
          schedule_type?: string | null
          scheduled_for?: string | null
          started_at?: string | null
          status?: string | null
          task_config?: Json | null
          task_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_tasks_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agents: {
        Row: {
          agent_config: Json | null
          agent_type: string
          approval_required: boolean | null
          autonomy_level: string | null
          average_execution_time: number | null
          capabilities: string[] | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          model_name: string
          model_provider: string
          name: string
          org_id: string
          slug: string
          status: string | null
          success_rate: number | null
          system_prompt: string | null
          task_count: number | null
          tools: Json | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          agent_config?: Json | null
          agent_type: string
          approval_required?: boolean | null
          autonomy_level?: string | null
          average_execution_time?: number | null
          capabilities?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          model_name: string
          model_provider: string
          name: string
          org_id: string
          slug: string
          status?: string | null
          success_rate?: number | null
          system_prompt?: string | null
          task_count?: number | null
          tools?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          agent_config?: Json | null
          agent_type?: string
          approval_required?: boolean | null
          autonomy_level?: string | null
          average_execution_time?: number | null
          capabilities?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          model_name?: string
          model_provider?: string
          name?: string
          org_id?: string
          slug?: string
          status?: string | null
          success_rate?: number | null
          system_prompt?: string | null
          task_count?: number | null
          tools?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_agents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_agents_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_assistants: {
        Row: {
          available_tools: string[] | null
          average_rating: number | null
          capabilities: string[] | null
          context_window: number | null
          conversation_count: number | null
          created_at: string | null
          created_by: string | null
          daily_message_limit: number | null
          description: string | null
          frequency_penalty: number | null
          greeting_message: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          knowledge_bases: string[] | null
          max_tokens: number | null
          memory_enabled: boolean | null
          memory_retention_days: number | null
          message_count: number | null
          model_name: string
          model_provider: string
          model_version: string | null
          monthly_message_limit: number | null
          name: string
          org_id: string
          persona_config: Json | null
          presence_penalty: number | null
          requires_auth: boolean | null
          slug: string
          system_prompt: string | null
          temperature: number | null
          top_p: number | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          available_tools?: string[] | null
          average_rating?: number | null
          capabilities?: string[] | null
          context_window?: number | null
          conversation_count?: number | null
          created_at?: string | null
          created_by?: string | null
          daily_message_limit?: number | null
          description?: string | null
          frequency_penalty?: number | null
          greeting_message?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          knowledge_bases?: string[] | null
          max_tokens?: number | null
          memory_enabled?: boolean | null
          memory_retention_days?: number | null
          message_count?: number | null
          model_name: string
          model_provider: string
          model_version?: string | null
          monthly_message_limit?: number | null
          name: string
          org_id: string
          persona_config?: Json | null
          presence_penalty?: number | null
          requires_auth?: boolean | null
          slug: string
          system_prompt?: string | null
          temperature?: number | null
          top_p?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          available_tools?: string[] | null
          average_rating?: number | null
          capabilities?: string[] | null
          context_window?: number | null
          conversation_count?: number | null
          created_at?: string | null
          created_by?: string | null
          daily_message_limit?: number | null
          description?: string | null
          frequency_penalty?: number | null
          greeting_message?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          knowledge_bases?: string[] | null
          max_tokens?: number | null
          memory_enabled?: boolean | null
          memory_retention_days?: number | null
          message_count?: number | null
          model_name?: string
          model_provider?: string
          model_version?: string | null
          monthly_message_limit?: number | null
          name?: string
          org_id?: string
          persona_config?: Json | null
          presence_penalty?: number | null
          requires_auth?: boolean | null
          slug?: string
          system_prompt?: string | null
          temperature?: number | null
          top_p?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_assistants_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_assistants_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_conversations: {
        Row: {
          assistant_id: string
          context: Json | null
          created_at: string | null
          ended_at: string | null
          id: string
          is_anonymous: boolean | null
          last_message_at: string | null
          message_count: number | null
          session_id: string | null
          started_at: string | null
          status: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          assistant_id: string
          context?: Json | null
          created_at?: string | null
          ended_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          session_id?: string | null
          started_at?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          assistant_id?: string
          context?: Json | null
          created_at?: string | null
          ended_at?: string | null
          id?: string
          is_anonymous?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          session_id?: string | null
          started_at?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_error_logs: {
        Row: {
          assistant_id: string | null
          conversation_id: string | null
          created_at: string | null
          error_code: string | null
          error_message: string
          error_type: string
          id: string
          is_resolved: boolean | null
          request_data: Json | null
          resolution_notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          system_state: Json | null
          user_id: string | null
        }
        Insert: {
          assistant_id?: string | null
          conversation_id?: string | null
          created_at?: string | null
          error_code?: string | null
          error_message: string
          error_type: string
          id?: string
          is_resolved?: boolean | null
          request_data?: Json | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          system_state?: Json | null
          user_id?: string | null
        }
        Update: {
          assistant_id?: string | null
          conversation_id?: string | null
          created_at?: string | null
          error_code?: string | null
          error_message?: string
          error_type?: string
          id?: string
          is_resolved?: boolean | null
          request_data?: Json | null
          resolution_notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          system_state?: Json | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_error_logs_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_error_logs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_feedback: {
        Row: {
          admin_response: string | null
          assistant_id: string | null
          category: string | null
          conversation_id: string | null
          correct_response: string | null
          correction_reason: string | null
          created_at: string | null
          feedback_text: string | null
          feedback_type: string
          id: string
          incorrect_response: string | null
          interaction_log_id: string | null
          rating: number | null
          resolved_at: string | null
          resolved_by: string | null
          status: string | null
          tags: string[] | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          admin_response?: string | null
          assistant_id?: string | null
          category?: string | null
          conversation_id?: string | null
          correct_response?: string | null
          correction_reason?: string | null
          created_at?: string | null
          feedback_text?: string | null
          feedback_type: string
          id?: string
          incorrect_response?: string | null
          interaction_log_id?: string | null
          rating?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_response?: string | null
          assistant_id?: string | null
          category?: string | null
          conversation_id?: string | null
          correct_response?: string | null
          correction_reason?: string | null
          created_at?: string | null
          feedback_text?: string | null
          feedback_type?: string
          id?: string
          incorrect_response?: string | null
          interaction_log_id?: string | null
          rating?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_feedback_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_feedback_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_feedback_interaction_log_id_fkey"
            columns: ["interaction_log_id"]
            isOneToOne: false
            referencedRelation: "ai_interaction_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_interaction_logs: {
        Row: {
          assistant_id: string | null
          assistant_response: string | null
          completed_at: string | null
          confidence_score: number | null
          context_data: Json | null
          conversation_id: string | null
          created_at: string | null
          function_calls: Json | null
          id: string
          input_tokens: number | null
          interaction_type: string
          model_name: string | null
          model_provider: string | null
          model_version: string | null
          output_tokens: number | null
          processing_time: number | null
          relevance_score: number | null
          response_time: number | null
          started_at: string | null
          system_prompt: string | null
          total_tokens: number | null
          user_feedback: string | null
          user_id: string | null
          user_message: string | null
          user_rating: number | null
        }
        Insert: {
          assistant_id?: string | null
          assistant_response?: string | null
          completed_at?: string | null
          confidence_score?: number | null
          context_data?: Json | null
          conversation_id?: string | null
          created_at?: string | null
          function_calls?: Json | null
          id?: string
          input_tokens?: number | null
          interaction_type: string
          model_name?: string | null
          model_provider?: string | null
          model_version?: string | null
          output_tokens?: number | null
          processing_time?: number | null
          relevance_score?: number | null
          response_time?: number | null
          started_at?: string | null
          system_prompt?: string | null
          total_tokens?: number | null
          user_feedback?: string | null
          user_id?: string | null
          user_message?: string | null
          user_rating?: number | null
        }
        Update: {
          assistant_id?: string | null
          assistant_response?: string | null
          completed_at?: string | null
          confidence_score?: number | null
          context_data?: Json | null
          conversation_id?: string | null
          created_at?: string | null
          function_calls?: Json | null
          id?: string
          input_tokens?: number | null
          interaction_type?: string
          model_name?: string | null
          model_provider?: string | null
          model_version?: string | null
          output_tokens?: number | null
          processing_time?: number | null
          relevance_score?: number | null
          response_time?: number | null
          started_at?: string | null
          system_prompt?: string | null
          total_tokens?: number | null
          user_feedback?: string | null
          user_id?: string | null
          user_message?: string | null
          user_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_interaction_logs_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_interaction_logs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_knowledge_bases: {
        Row: {
          chunk_count: number | null
          chunk_overlap: number | null
          chunk_size: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          document_count: number | null
          embedding_model: string | null
          id: string
          kb_type: string
          last_sync_at: string | null
          last_updated_at: string | null
          name: string
          org_id: string
          source_config: Json | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          chunk_count?: number | null
          chunk_overlap?: number | null
          chunk_size?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          document_count?: number | null
          embedding_model?: string | null
          id?: string
          kb_type: string
          last_sync_at?: string | null
          last_updated_at?: string | null
          name: string
          org_id: string
          source_config?: Json | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          chunk_count?: number | null
          chunk_overlap?: number | null
          chunk_size?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          document_count?: number | null
          embedding_model?: string | null
          id?: string
          kb_type?: string
          last_sync_at?: string | null
          last_updated_at?: string | null
          name?: string
          org_id?: string
          source_config?: Json | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_knowledge_bases_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_knowledge_bases_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_memory: {
        Row: {
          access_count: number | null
          assistant_id: string
          confidence_score: number | null
          conversation_id: string | null
          created_at: string | null
          expires_at: string | null
          id: string
          importance_score: number | null
          last_accessed_at: string | null
          memory_key: string
          memory_type: string
          memory_value: Json
          source: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          access_count?: number | null
          assistant_id: string
          confidence_score?: number | null
          conversation_id?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          importance_score?: number | null
          last_accessed_at?: string | null
          memory_key: string
          memory_type: string
          memory_value: Json
          source?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          access_count?: number | null
          assistant_id?: string
          confidence_score?: number | null
          conversation_id?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          importance_score?: number | null
          last_accessed_at?: string | null
          memory_key?: string
          memory_type?: string
          memory_value?: Json
          source?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_memory_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_memory_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_summaries: {
        Row: {
          created_at: string | null
          created_by: string | null
          data_period_end: string
          data_period_start: string
          generation_time: number | null
          id: string
          key_findings: string[] | null
          model_used: string | null
          org_id: string
          summary_text: string
          summary_type: string
          title: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          data_period_end: string
          data_period_start: string
          generation_time?: number | null
          id?: string
          key_findings?: string[] | null
          model_used?: string | null
          org_id: string
          summary_text: string
          summary_type: string
          title: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          data_period_end?: string
          data_period_start?: string
          generation_time?: number | null
          id?: string
          key_findings?: string[] | null
          model_used?: string | null
          org_id?: string
          summary_text?: string
          summary_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_summaries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_summaries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_training_data: {
        Row: {
          assistant_id: string | null
          confidence_score: number | null
          context_data: Json | null
          created_at: string | null
          created_by: string | null
          expected_output: string
          feedback_id: string | null
          id: string
          input_text: string
          quality_score: number | null
          status: string | null
          training_run_id: string | null
          used_in_training: boolean | null
        }
        Insert: {
          assistant_id?: string | null
          confidence_score?: number | null
          context_data?: Json | null
          created_at?: string | null
          created_by?: string | null
          expected_output: string
          feedback_id?: string | null
          id?: string
          input_text: string
          quality_score?: number | null
          status?: string | null
          training_run_id?: string | null
          used_in_training?: boolean | null
        }
        Update: {
          assistant_id?: string | null
          confidence_score?: number | null
          context_data?: Json | null
          created_at?: string | null
          created_by?: string | null
          expected_output?: string
          feedback_id?: string | null
          id?: string
          input_text?: string
          quality_score?: number | null
          status?: string | null
          training_run_id?: string | null
          used_in_training?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_training_data_assistant_id_fkey"
            columns: ["assistant_id"]
            isOneToOne: false
            referencedRelation: "ai_assistants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_training_data_feedback_id_fkey"
            columns: ["feedback_id"]
            isOneToOne: false
            referencedRelation: "ai_feedback"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_dashboards: {
        Row: {
          auto_refresh_interval: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          filters: Json | null
          id: string
          is_public: boolean | null
          is_template: boolean | null
          layout: Json | null
          name: string
          org_id: string
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          auto_refresh_interval?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          filters?: Json | null
          id?: string
          is_public?: boolean | null
          is_template?: boolean | null
          layout?: Json | null
          name: string
          org_id: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          auto_refresh_interval?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          filters?: Json | null
          id?: string
          is_public?: boolean | null
          is_template?: boolean | null
          layout?: Json | null
          name?: string
          org_id?: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_dashboards_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_dashboards_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_events: {
        Row: {
          created_at: string | null
          event_category: string | null
          event_name: string
          id: string
          ip_address: unknown
          org_id: string
          properties: Json | null
          session_id: string | null
          timestamp: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          event_category?: string | null
          event_name: string
          id?: string
          ip_address?: unknown
          org_id: string
          properties?: Json | null
          session_id?: string | null
          timestamp?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_category?: string | null
          event_name?: string
          id?: string
          ip_address?: unknown
          org_id?: string
          properties?: Json | null
          session_id?: string | null
          timestamp?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_views: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          dimensions: string[] | null
          id: string
          is_public: boolean | null
          measures: string[] | null
          name: string
          org_id: string
          query: Json
          updated_at: string | null
          view_type: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          dimensions?: string[] | null
          id?: string
          is_public?: boolean | null
          measures?: string[] | null
          name: string
          org_id: string
          query: Json
          updated_at?: string | null
          view_type: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          dimensions?: string[] | null
          id?: string
          is_public?: boolean | null
          measures?: string[] | null
          name?: string
          org_id?: string
          query?: Json
          updated_at?: string | null
          view_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "analytics_views_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_views_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_attendees: {
        Row: {
          appointment_id: string
          created_at: string | null
          email: string | null
          id: string
          name: string | null
          response_at: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          appointment_id: string
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string | null
          response_at?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          appointment_id?: string
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string | null
          response_at?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_attendees_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_types: {
        Row: {
          buffer_time: number | null
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          duration: number
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          requires_approval: boolean | null
          updated_at: string | null
        }
        Insert: {
          buffer_time?: number | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration: number
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          requires_approval?: boolean | null
          updated_at?: string | null
        }
        Update: {
          buffer_time?: number | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration?: number
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          requires_approval?: boolean | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointment_types_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_types_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          attendees: string[] | null
          created_at: string | null
          created_by: string | null
          description: string | null
          end_time: string
          id: string
          location: string | null
          meeting_url: string | null
          metadata: Json | null
          org_id: string
          organizer_id: string | null
          start_time: string
          status: string | null
          timezone: string | null
          title: string
          type_id: string
          updated_at: string | null
        }
        Insert: {
          attendees?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time: string
          id?: string
          location?: string | null
          meeting_url?: string | null
          metadata?: Json | null
          org_id: string
          organizer_id?: string | null
          start_time: string
          status?: string | null
          timezone?: string | null
          title: string
          type_id: string
          updated_at?: string | null
        }
        Update: {
          attendees?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time?: string
          id?: string
          location?: string | null
          meeting_url?: string | null
          metadata?: Json | null
          org_id?: string
          organizer_id?: string | null
          start_time?: string
          status?: string | null
          timezone?: string | null
          title?: string
          type_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_type_id_fkey"
            columns: ["type_id"]
            isOneToOne: false
            referencedRelation: "appointment_types"
            referencedColumns: ["id"]
          },
        ]
      }
      audience_segments: {
        Row: {
          created_at: string | null
          created_by: string | null
          criteria: Json
          description: string | null
          estimated_size: number | null
          id: string
          is_active: boolean | null
          is_dynamic: boolean | null
          last_calculated_at: string | null
          name: string
          org_id: string
          segment_type: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          criteria: Json
          description?: string | null
          estimated_size?: number | null
          id?: string
          is_active?: boolean | null
          is_dynamic?: boolean | null
          last_calculated_at?: string | null
          name: string
          org_id: string
          segment_type?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          criteria?: Json
          description?: string | null
          estimated_size?: number | null
          id?: string
          is_active?: boolean | null
          is_dynamic?: boolean | null
          last_calculated_at?: string | null
          name?: string
          org_id?: string
          segment_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audience_segments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audience_segments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          actor_id: string | null
          actor_type: string
          created_at: string | null
          description: string | null
          event_category: string
          event_type: string
          id: string
          ip_address: unknown
          metadata: Json | null
          org_id: string
          target_id: string | null
          target_type: string | null
          user_agent: string | null
        }
        Insert: {
          actor_id?: string | null
          actor_type: string
          created_at?: string | null
          description?: string | null
          event_category: string
          event_type: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          org_id: string
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          actor_id?: string | null
          actor_type?: string
          created_at?: string | null
          description?: string | null
          event_category?: string
          event_type?: string
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          org_id?: string
          target_id?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_workflows: {
        Row: {
          conditions: Json | null
          created_at: string | null
          created_by: string | null
          description: string | null
          execution_count: number | null
          failure_count: number | null
          id: string
          last_executed_at: string | null
          max_retries: number | null
          name: string
          org_id: string
          retry_delay: string | null
          status: string | null
          steps: Json | null
          success_count: number | null
          timeout_duration: string | null
          trigger_config: Json | null
          trigger_type: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          conditions?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          execution_count?: number | null
          failure_count?: number | null
          id?: string
          last_executed_at?: string | null
          max_retries?: number | null
          name: string
          org_id: string
          retry_delay?: string | null
          status?: string | null
          steps?: Json | null
          success_count?: number | null
          timeout_duration?: string | null
          trigger_config?: Json | null
          trigger_type: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          conditions?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          execution_count?: number | null
          failure_count?: number | null
          id?: string
          last_executed_at?: string | null
          max_retries?: number | null
          name?: string
          org_id?: string
          retry_delay?: string | null
          status?: string | null
          steps?: Json | null
          success_count?: number | null
          timeout_duration?: string | null
          trigger_config?: Json | null
          trigger_type?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_workflows_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_workflows_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_configurations: {
        Row: {
          backup_type: string
          created_at: string | null
          created_by: string | null
          frequency: string
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          retention_days: number
          storage_location: string | null
          tables_to_backup: string[] | null
          updated_at: string | null
        }
        Insert: {
          backup_type: string
          created_at?: string | null
          created_by?: string | null
          frequency: string
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          retention_days?: number
          storage_location?: string | null
          tables_to_backup?: string[] | null
          updated_at?: string | null
        }
        Update: {
          backup_type?: string
          created_at?: string | null
          created_by?: string | null
          frequency?: string
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          retention_days?: number
          storage_location?: string | null
          tables_to_backup?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backup_configurations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "backup_configurations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_records: {
        Row: {
          backup_name: string
          backup_size: number | null
          completed_at: string | null
          configuration_id: string
          created_at: string | null
          error_message: string | null
          file_path: string | null
          id: string
          started_at: string | null
          status: string | null
        }
        Insert: {
          backup_name: string
          backup_size?: number | null
          completed_at?: string | null
          configuration_id: string
          created_at?: string | null
          error_message?: string | null
          file_path?: string | null
          id?: string
          started_at?: string | null
          status?: string | null
        }
        Update: {
          backup_name?: string
          backup_size?: number | null
          completed_at?: string | null
          configuration_id?: string
          created_at?: string | null
          error_message?: string | null
          file_path?: string | null
          id?: string
          started_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backup_records_configuration_id_fkey"
            columns: ["configuration_id"]
            isOneToOne: false
            referencedRelation: "backup_configurations"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_schedules: {
        Row: {
          backup_config: Json
          created_at: string | null
          created_by: string | null
          cron_expression: string
          description: string | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          name: string
          next_run_at: string | null
          org_id: string
          timezone: string | null
          updated_at: string | null
        }
        Insert: {
          backup_config: Json
          created_at?: string | null
          created_by?: string | null
          cron_expression: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name: string
          next_run_at?: string | null
          org_id: string
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          backup_config?: Json
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name?: string
          next_run_at?: string | null
          org_id?: string
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backup_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "backup_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      backups: {
        Row: {
          backup_scope: string
          backup_size: number | null
          backup_type: string
          completed_at: string | null
          compressed_size: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          expires_at: string | null
          file_count: number | null
          id: string
          name: string
          org_id: string
          started_at: string | null
          status: string | null
          storage_location: string | null
          storage_type: string | null
        }
        Insert: {
          backup_scope: string
          backup_size?: number | null
          backup_type: string
          completed_at?: string | null
          compressed_size?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          file_count?: number | null
          id?: string
          name: string
          org_id: string
          started_at?: string | null
          status?: string | null
          storage_location?: string | null
          storage_type?: string | null
        }
        Update: {
          backup_scope?: string
          backup_size?: number | null
          backup_type?: string
          completed_at?: string | null
          compressed_size?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          expires_at?: string | null
          file_count?: number | null
          id?: string
          name?: string
          org_id?: string
          started_at?: string | null
          status?: string | null
          storage_location?: string | null
          storage_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "backups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "backups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_accounts: {
        Row: {
          account_name: string
          account_number: string
          account_type: string
          available_balance: number | null
          bank_name: string
          created_at: string | null
          created_by: string | null
          currency: string | null
          current_balance: number | null
          id: string
          is_active: boolean | null
          is_primary: boolean | null
          org_id: string
          routing_number: string | null
          updated_at: string | null
        }
        Insert: {
          account_name: string
          account_number: string
          account_type: string
          available_balance?: number | null
          bank_name: string
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          current_balance?: number | null
          id?: string
          is_active?: boolean | null
          is_primary?: boolean | null
          org_id: string
          routing_number?: string | null
          updated_at?: string | null
        }
        Update: {
          account_name?: string
          account_number?: string
          account_type?: string
          available_balance?: number | null
          bank_name?: string
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          current_balance?: number | null
          id?: string
          is_active?: boolean | null
          is_primary?: boolean | null
          org_id?: string
          routing_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_accounts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_accounts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      beta_feature_feedback: {
        Row: {
          created_at: string | null
          feature_id: string
          feedback_text: string | null
          feedback_type: string | null
          id: string
          rating: number | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          feature_id: string
          feedback_text?: string | null
          feedback_type?: string | null
          id?: string
          rating?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          feature_id?: string
          feedback_text?: string | null
          feedback_type?: string | null
          id?: string
          rating?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "beta_feature_feedback_feature_id_fkey"
            columns: ["feature_id"]
            isOneToOne: false
            referencedRelation: "beta_features"
            referencedColumns: ["id"]
          },
        ]
      }
      beta_features: {
        Row: {
          access_type: string | null
          allowed_roles: string[] | null
          allowed_users: string[] | null
          average_rating: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          feature_key: string
          feedback_count: number | null
          id: string
          name: string
          org_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          access_type?: string | null
          allowed_roles?: string[] | null
          allowed_users?: string[] | null
          average_rating?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          feature_key: string
          feedback_count?: number | null
          id?: string
          name: string
          org_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          access_type?: string | null
          allowed_roles?: string[] | null
          allowed_users?: string[] | null
          average_rating?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          feature_key?: string
          feedback_count?: number | null
          id?: string
          name?: string
          org_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "beta_features_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "beta_features_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_invoices: {
        Row: {
          amount_due: number
          amount_paid: number | null
          created_at: string | null
          currency: string | null
          description: string | null
          due_date: string | null
          id: string
          invoice_date: string
          invoice_number: string
          metadata: Json | null
          org_id: string
          paid_at: string | null
          status: string
          stripe_invoice_id: string | null
          subscription_id: string | null
          updated_at: string | null
        }
        Insert: {
          amount_due: number
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_date: string
          invoice_number: string
          metadata?: Json | null
          org_id: string
          paid_at?: string | null
          status: string
          stripe_invoice_id?: string | null
          subscription_id?: string | null
          updated_at?: string | null
        }
        Update: {
          amount_due?: number
          amount_paid?: number | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          invoice_date?: string
          invoice_number?: string
          metadata?: Json | null
          org_id?: string
          paid_at?: string | null
          status?: string
          stripe_invoice_id?: string | null
          subscription_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "billing_invoices_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_invoices_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "billing_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_plans: {
        Row: {
          created_at: string | null
          currency: string | null
          description: string | null
          features: Json | null
          id: string
          is_active: boolean | null
          is_popular: boolean | null
          limits: Json | null
          name: string
          price_monthly: number | null
          price_yearly: number | null
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          currency?: string | null
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean | null
          is_popular?: boolean | null
          limits?: Json | null
          name: string
          price_monthly?: number | null
          price_yearly?: number | null
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          currency?: string | null
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean | null
          is_popular?: boolean | null
          limits?: Json | null
          name?: string
          price_monthly?: number | null
          price_yearly?: number | null
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      billing_receipts: {
        Row: {
          amount_paid: number
          created_at: string | null
          currency: string | null
          id: string
          invoice_id: string
          org_id: string
          payment_method: string | null
          receipt_data: Json | null
          receipt_number: string
          receipt_url: string | null
        }
        Insert: {
          amount_paid: number
          created_at?: string | null
          currency?: string | null
          id?: string
          invoice_id: string
          org_id: string
          payment_method?: string | null
          receipt_data?: Json | null
          receipt_number: string
          receipt_url?: string | null
        }
        Update: {
          amount_paid?: number
          created_at?: string | null
          currency?: string | null
          id?: string
          invoice_id?: string
          org_id?: string
          payment_method?: string | null
          receipt_data?: Json | null
          receipt_number?: string
          receipt_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "billing_receipts_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "billing_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_receipts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_receipts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      billing_subscriptions: {
        Row: {
          amount: number
          canceled_at: string | null
          created_at: string | null
          currency: string | null
          current_period_end: string | null
          current_period_start: string | null
          ended_at: string | null
          id: string
          interval: string
          org_id: string
          plan_id: string
          started_at: string
          status: string
          stripe_subscription_id: string | null
          trial_end: string | null
          trial_start: string | null
          updated_at: string | null
        }
        Insert: {
          amount: number
          canceled_at?: string | null
          created_at?: string | null
          currency?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          ended_at?: string | null
          id?: string
          interval: string
          org_id: string
          plan_id: string
          started_at: string
          status: string
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          canceled_at?: string | null
          created_at?: string | null
          currency?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          ended_at?: string | null
          id?: string
          interval?: string
          org_id?: string
          plan_id?: string
          started_at?: string
          status?: string
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "billing_subscriptions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_subscriptions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "billing_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "billing_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          address: Json | null
          assigned_to: string | null
          attendees: Json | null
          booking_type: Database["public"]["Enums"]["booking_type"]
          cancel_reason: string | null
          cancelled_at: string | null
          completed_at: string | null
          confirmed_date: string | null
          confirmed_time: string | null
          created_at: string | null
          dealer_id: string | null
          description: string | null
          duration_minutes: number | null
          id: string
          internal_notes: string | null
          location_type: string | null
          notes: string | null
          project_id: string | null
          property_id: string | null
          reminder_sent: boolean | null
          requested_by: string | null
          requested_date: string | null
          requested_time: string | null
          status: Database["public"]["Enums"]["booking_status"] | null
          tags: string[] | null
          title: string
          updated_at: string | null
          virtual_link: string | null
        }
        Insert: {
          address?: Json | null
          assigned_to?: string | null
          attendees?: Json | null
          booking_type: Database["public"]["Enums"]["booking_type"]
          cancel_reason?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          confirmed_date?: string | null
          confirmed_time?: string | null
          created_at?: string | null
          dealer_id?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          internal_notes?: string | null
          location_type?: string | null
          notes?: string | null
          project_id?: string | null
          property_id?: string | null
          reminder_sent?: boolean | null
          requested_by?: string | null
          requested_date?: string | null
          requested_time?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          virtual_link?: string | null
        }
        Update: {
          address?: Json | null
          assigned_to?: string | null
          attendees?: Json | null
          booking_type?: Database["public"]["Enums"]["booking_type"]
          cancel_reason?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          confirmed_date?: string | null
          confirmed_time?: string | null
          created_at?: string | null
          dealer_id?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          internal_notes?: string | null
          location_type?: string | null
          notes?: string | null
          project_id?: string | null
          property_id?: string | null
          reminder_sent?: boolean | null
          requested_by?: string | null
          requested_date?: string | null
          requested_time?: string | null
          status?: Database["public"]["Enums"]["booking_status"] | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          virtual_link?: string | null
        }
        Relationships: []
      }
      budgets: {
        Row: {
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string | null
          id: string
          name: string
          org_id: string
          period_end: string
          period_start: string
          remaining_amount: number | null
          spent_amount: number | null
          status: string | null
          total_budget: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          name: string
          org_id: string
          period_end: string
          period_start: string
          remaining_amount?: number | null
          spent_amount?: number | null
          status?: string | null
          total_budget: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          name?: string
          org_id?: string
          period_end?: string
          period_start?: string
          remaining_amount?: number | null
          spent_amount?: number | null
          status?: string | null
          total_budget?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "budgets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "budgets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_templates: {
        Row: {
          builder_id: string
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          download_count: number | null
          id: string
          is_featured: boolean | null
          is_premium: boolean | null
          name: string
          preview_image_url: string | null
          rating: number | null
          tags: string[] | null
          template_data: Json
          updated_at: string | null
        }
        Insert: {
          builder_id: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          download_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_premium?: boolean | null
          name: string
          preview_image_url?: string | null
          rating?: number | null
          tags?: string[] | null
          template_data: Json
          updated_at?: string | null
        }
        Update: {
          builder_id?: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          download_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_premium?: boolean | null
          name?: string
          preview_image_url?: string | null
          rating?: number | null
          tags?: string[] | null
          template_data?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "builder_templates_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
        ]
      }
      builders: {
        Row: {
          builder_type: string
          category: string | null
          config: Json | null
          created_at: string | null
          created_by: string | null
          default_values: Json | null
          id: string
          is_public: boolean | null
          is_template: boolean | null
          last_used_at: string | null
          name: string
          org_id: string
          schema: Json | null
          site_id: string | null
          status: string | null
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
          validation_rules: Json | null
        }
        Insert: {
          builder_type: string
          category?: string | null
          config?: Json | null
          created_at?: string | null
          created_by?: string | null
          default_values?: Json | null
          id?: string
          is_public?: boolean | null
          is_template?: boolean | null
          last_used_at?: string | null
          name: string
          org_id: string
          schema?: Json | null
          site_id?: string | null
          status?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          validation_rules?: Json | null
        }
        Update: {
          builder_type?: string
          category?: string | null
          config?: Json | null
          created_at?: string | null
          created_by?: string | null
          default_values?: Json | null
          id?: string
          is_public?: boolean | null
          is_template?: boolean | null
          last_used_at?: string | null
          name?: string
          org_id?: string
          schema?: Json | null
          site_id?: string | null
          status?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          validation_rules?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "builders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "builders_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      buildings: {
        Row: {
          access_codes: string[] | null
          address: string | null
          created_at: string | null
          elevators: number | null
          floors: number
          id: string
          name: string
          notes: string | null
          property_id: string | null
          stairwells: number | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          access_codes?: string[] | null
          address?: string | null
          created_at?: string | null
          elevators?: number | null
          floors?: number
          id?: string
          name: string
          notes?: string | null
          property_id?: string | null
          stairwells?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          access_codes?: string[] | null
          address?: string | null
          created_at?: string | null
          elevators?: number | null
          floors?: number
          id?: string
          name?: string
          notes?: string | null
          property_id?: string | null
          stairwells?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "buildings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      business_cards: {
        Row: {
          card_data: Json | null
          card_image_url: string | null
          card_name: string | null
          contact_id: string
          created_at: string | null
          created_by: string | null
          id: string
          scanned_at: string | null
        }
        Insert: {
          card_data?: Json | null
          card_image_url?: string | null
          card_name?: string | null
          contact_id: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          scanned_at?: string | null
        }
        Update: {
          card_data?: Json | null
          card_image_url?: string | null
          card_name?: string | null
          contact_id?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          scanned_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_cards_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_availability: {
        Row: {
          created_at: string | null
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean | null
          start_time: string
          timezone: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          day_of_week: number
          end_time: string
          id?: string
          is_active?: boolean | null
          start_time: string
          timezone?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: number
          end_time?: string
          id?: string
          is_active?: boolean | null
          start_time?: string
          timezone?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      card_data_cache: {
        Row: {
          cache_key: string
          cached_data: Json
          card_id: string
          created_at: string | null
          expires_at: string
          id: string
        }
        Insert: {
          cache_key: string
          cached_data: Json
          card_id: string
          created_at?: string | null
          expires_at: string
          id?: string
        }
        Update: {
          cache_key?: string
          cached_data?: Json
          card_id?: string
          created_at?: string | null
          expires_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_data_cache_card_id_fkey"
            columns: ["card_id"]
            isOneToOne: false
            referencedRelation: "dashboard_cards"
            referencedColumns: ["id"]
          },
        ]
      }
      changelog_entries: {
        Row: {
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          entry_type: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          org_id: string
          release_date: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          version: string | null
        }
        Insert: {
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          entry_type?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          org_id: string
          release_date?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          version?: string | null
        }
        Update: {
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          entry_type?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          org_id?: string
          release_date?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "changelog_entries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "changelog_entries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      channels: {
        Row: {
          created_at: string | null
          id: number
          is_private: boolean | null
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          is_private?: boolean | null
          name: string
        }
        Update: {
          created_at?: string | null
          id?: number
          is_private?: boolean | null
          name?: string
        }
        Relationships: []
      }
      chat_channels: {
        Row: {
          allow_reactions: boolean | null
          allow_threads: boolean | null
          channel_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_archived: boolean | null
          name: string
          org_id: string
          topic: string | null
          updated_at: string | null
        }
        Insert: {
          allow_reactions?: boolean | null
          allow_threads?: boolean | null
          channel_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean | null
          name: string
          org_id: string
          topic?: string | null
          updated_at?: string | null
        }
        Update: {
          allow_reactions?: boolean | null
          allow_threads?: boolean | null
          channel_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_archived?: boolean | null
          name?: string
          org_id?: string
          topic?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_channels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_channels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_product: {
        Row: {
          Box_Dimensions: string | null
          Category: string | null
          Collection: string | null
          Dealer_Price: number | null
          Depth_in: number | null
          Door_Count: number | null
          Door_Style: string | null
          Door_Style_Img_URL: string | null
          Finish: string | null
          Hardware_Count: number | null
          Height_in: number | null
          List_Price: number | null
          Shelf_Count: number | null
          Shipping_Category: string | null
          SKU: string
          Supplier: string | null
          Supplier_Email: string | null
          Supplier_Rep: string | null
          Tier_1_Price: number | null
          Tier_2_Price: number | null
          Tier_3_Price: number | null
          Weight_lbs: number | null
        }
        Insert: {
          Box_Dimensions?: string | null
          Category?: string | null
          Collection?: string | null
          Dealer_Price?: number | null
          Depth_in?: number | null
          Door_Count?: number | null
          Door_Style?: string | null
          Door_Style_Img_URL?: string | null
          Finish?: string | null
          Hardware_Count?: number | null
          Height_in?: number | null
          List_Price?: number | null
          Shelf_Count?: number | null
          Shipping_Category?: string | null
          SKU: string
          Supplier?: string | null
          Supplier_Email?: string | null
          Supplier_Rep?: string | null
          Tier_1_Price?: number | null
          Tier_2_Price?: number | null
          Tier_3_Price?: number | null
          Weight_lbs?: number | null
        }
        Update: {
          Box_Dimensions?: string | null
          Category?: string | null
          Collection?: string | null
          Dealer_Price?: number | null
          Depth_in?: number | null
          Door_Count?: number | null
          Door_Style?: string | null
          Door_Style_Img_URL?: string | null
          Finish?: string | null
          Hardware_Count?: number | null
          Height_in?: number | null
          List_Price?: number | null
          Shelf_Count?: number | null
          Shipping_Category?: string | null
          SKU?: string
          Supplier?: string | null
          Supplier_Email?: string | null
          Supplier_Rep?: string | null
          Tier_1_Price?: number | null
          Tier_2_Price?: number | null
          Tier_3_Price?: number | null
          Weight_lbs?: number | null
        }
        Relationships: []
      }
      code_usage: {
        Row: {
          code_id: string | null
          id: string
          used_at: string | null
          user_id: string | null
        }
        Insert: {
          code_id?: string | null
          id?: string
          used_at?: string | null
          user_id?: string | null
        }
        Update: {
          code_id?: string | null
          id?: string
          used_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "code_usage_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "access_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      cohort_analysis: {
        Row: {
          analysis_date: string | null
          cohort_id: string
          cohort_period_end: string
          cohort_period_start: string
          cohort_size: number
          id: string
          retention_data: Json | null
          revenue_data: Json | null
        }
        Insert: {
          analysis_date?: string | null
          cohort_id: string
          cohort_period_end: string
          cohort_period_start: string
          cohort_size: number
          id?: string
          retention_data?: Json | null
          revenue_data?: Json | null
        }
        Update: {
          analysis_date?: string | null
          cohort_id?: string
          cohort_period_end?: string
          cohort_period_start?: string
          cohort_size?: number
          id?: string
          retention_data?: Json | null
          revenue_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "cohort_analysis_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohort_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      cohort_definitions: {
        Row: {
          cohort_period: string | null
          cohort_type: string
          created_at: string | null
          created_by: string | null
          definition_criteria: Json
          description: string | null
          id: string
          name: string
          org_id: string
          updated_at: string | null
        }
        Insert: {
          cohort_period?: string | null
          cohort_type: string
          created_at?: string | null
          created_by?: string | null
          definition_criteria: Json
          description?: string | null
          id?: string
          name: string
          org_id: string
          updated_at?: string | null
        }
        Update: {
          cohort_period?: string | null
          cohort_type?: string
          created_at?: string | null
          created_by?: string | null
          definition_criteria?: Json
          description?: string | null
          id?: string
          name?: string
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cohort_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cohort_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      community_categories: {
        Row: {
          allow_anonymous_posts: boolean | null
          color: string | null
          created_at: string | null
          created_by: string | null
          depth: number | null
          description: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          parent_id: string | null
          post_count: number | null
          require_approval: boolean | null
          slug: string
          sort_order: number | null
          topic_count: number | null
          updated_at: string | null
        }
        Insert: {
          allow_anonymous_posts?: boolean | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          parent_id?: string | null
          post_count?: number | null
          require_approval?: boolean | null
          slug: string
          sort_order?: number | null
          topic_count?: number | null
          updated_at?: string | null
        }
        Update: {
          allow_anonymous_posts?: boolean | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          parent_id?: string | null
          post_count?: number | null
          require_approval?: boolean | null
          slug?: string
          sort_order?: number | null
          topic_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "community_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      community_forums: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          post_count: number | null
          slug: string
          topic_count: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          post_count?: number | null
          slug: string
          topic_count?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          post_count?: number | null
          slug?: string
          topic_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_forums_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_forums_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          depth: number | null
          id: string
          is_approved: boolean | null
          is_flagged: boolean | null
          is_solution: boolean | null
          like_count: number | null
          parent_id: string | null
          topic_id: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          is_solution?: boolean | null
          like_count?: number | null
          parent_id?: string | null
          topic_id: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          is_solution?: boolean | null
          like_count?: number | null
          parent_id?: string | null
          topic_id?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_posts_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "community_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      community_reactions: {
        Row: {
          created_at: string | null
          id: string
          reaction_type: string
          target_id: string
          target_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          reaction_type: string
          target_id: string
          target_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          reaction_type?: string
          target_id?: string
          target_type?: string
          user_id?: string
        }
        Relationships: []
      }
      community_topics: {
        Row: {
          category_id: string
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_approved: boolean | null
          is_featured: boolean | null
          is_locked: boolean | null
          is_pinned: boolean | null
          like_count: number | null
          reply_count: number | null
          slug: string
          tags: string[] | null
          title: string
          topic_type: string | null
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          category_id: string
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_approved?: boolean | null
          is_featured?: boolean | null
          is_locked?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          reply_count?: number | null
          slug: string
          tags?: string[] | null
          title: string
          topic_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          category_id?: string
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_approved?: boolean | null
          is_featured?: boolean | null
          is_locked?: boolean | null
          is_pinned?: boolean | null
          like_count?: number | null
          reply_count?: number | null
          slug?: string
          tags?: string[] | null
          title?: string
          topic_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "community_topics_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "community_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          created_at: string | null
          domain: string | null
          feature_flags: Json | null
          id: string
          logo: string | null
          name: string
          owner_id: string | null
          parent_company_id: string | null
          subscription_tier: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          domain?: string | null
          feature_flags?: Json | null
          id?: string
          logo?: string | null
          name: string
          owner_id?: string | null
          parent_company_id?: string | null
          subscription_tier?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          domain?: string | null
          feature_flags?: Json | null
          id?: string
          logo?: string | null
          name?: string
          owner_id?: string | null
          parent_company_id?: string | null
          subscription_tier?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "companies_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "companies_parent_company_id_fkey"
            columns: ["parent_company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_invitations: {
        Row: {
          company_id: string
          created_at: string | null
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: string
          status: string
          token: string
        }
        Insert: {
          company_id: string
          created_at?: string | null
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role?: string
          status?: string
          token?: string
        }
        Update: {
          company_id?: string
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_invitations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_invitations_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      company_members: {
        Row: {
          company_id: string
          id: string
          invited_by: string | null
          joined_at: string | null
          role: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          company_id: string
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          role?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          company_id?: string
          id?: string
          invited_by?: string | null
          joined_at?: string | null
          role?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_members_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_members_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_records: {
        Row: {
          compliance_data: Json | null
          created_at: string | null
          created_by: string | null
          description: string | null
          effective_date: string | null
          expiry_date: string | null
          id: string
          org_id: string
          record_type: string
          reference_id: string | null
          status: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          compliance_data?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          effective_date?: string | null
          expiry_date?: string | null
          id?: string
          org_id: string
          record_type: string
          reference_id?: string | null
          status?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          compliance_data?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          effective_date?: string | null
          expiry_date?: string | null
          id?: string
          org_id?: string
          record_type?: string
          reference_id?: string | null
          status?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      console_actions: {
        Row: {
          action_config: Json | null
          action_type: string
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_dangerous: boolean | null
          last_used_at: string | null
          name: string
          org_id: string
          required_permissions: string[] | null
          tags: string[] | null
          updated_at: string | null
          usage_count: number | null
        }
        Insert: {
          action_config?: Json | null
          action_type: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_dangerous?: boolean | null
          last_used_at?: string | null
          name: string
          org_id: string
          required_permissions?: string[] | null
          tags?: string[] | null
          updated_at?: string | null
          usage_count?: number | null
        }
        Update: {
          action_config?: Json | null
          action_type?: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_dangerous?: boolean | null
          last_used_at?: string | null
          name?: string
          org_id?: string
          required_permissions?: string[] | null
          tags?: string[] | null
          updated_at?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "console_actions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "console_actions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      console_shortcuts: {
        Row: {
          action_id: string | null
          created_at: string | null
          description: string | null
          id: string
          last_used_at: string | null
          name: string
          shortcut_key: string
          updated_at: string | null
          usage_count: number | null
          user_id: string
        }
        Insert: {
          action_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          last_used_at?: string | null
          name: string
          shortcut_key: string
          updated_at?: string | null
          usage_count?: number | null
          user_id: string
        }
        Update: {
          action_id?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          last_used_at?: string | null
          name?: string
          shortcut_key?: string
          updated_at?: string | null
          usage_count?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "console_shortcuts_action_id_fkey"
            columns: ["action_id"]
            isOneToOne: false
            referencedRelation: "console_actions"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_group_members: {
        Row: {
          added_at: string | null
          added_by: string | null
          contact_id: string
          group_id: string
          id: string
        }
        Insert: {
          added_at?: string | null
          added_by?: string | null
          contact_id: string
          group_id: string
          id?: string
        }
        Update: {
          added_at?: string | null
          added_by?: string | null
          contact_id?: string
          group_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_group_members_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "contact_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_groups: {
        Row: {
          contact_count: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          group_type: string | null
          id: string
          name: string
          org_id: string
          rules: Json | null
          updated_at: string | null
        }
        Insert: {
          contact_count?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          group_type?: string | null
          id?: string
          name: string
          org_id: string
          rules?: Json | null
          updated_at?: string | null
        }
        Update: {
          contact_count?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          group_type?: string | null
          id?: string
          name?: string
          org_id?: string
          rules?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contact_groups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contact_groups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_roles: {
        Row: {
          contact_id: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_primary: boolean | null
          role_name: string
        }
        Insert: {
          contact_id: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_primary?: boolean | null
          role_name: string
        }
        Update: {
          contact_id?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_primary?: boolean | null
          role_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_roles_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          birthday: string | null
          city: string | null
          company_name: string | null
          country: string | null
          created_at: string | null
          created_by: string | null
          department: string | null
          do_not_call: boolean | null
          do_not_email: boolean | null
          email: string | null
          first_name: string
          id: string
          is_active: boolean | null
          job_title: string | null
          last_name: string
          lead_id: string | null
          metadata: Json | null
          middle_name: string | null
          mobile: string | null
          org_id: string
          phone: string | null
          postal_code: string | null
          prefix: string | null
          state: string | null
          suffix: string | null
          tags: string[] | null
          timezone: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          birthday?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          department?: string | null
          do_not_call?: boolean | null
          do_not_email?: boolean | null
          email?: string | null
          first_name: string
          id?: string
          is_active?: boolean | null
          job_title?: string | null
          last_name: string
          lead_id?: string | null
          metadata?: Json | null
          middle_name?: string | null
          mobile?: string | null
          org_id: string
          phone?: string | null
          postal_code?: string | null
          prefix?: string | null
          state?: string | null
          suffix?: string | null
          tags?: string[] | null
          timezone?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          birthday?: string | null
          city?: string | null
          company_name?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          department?: string | null
          do_not_call?: boolean | null
          do_not_email?: boolean | null
          email?: string | null
          first_name?: string
          id?: string
          is_active?: boolean | null
          job_title?: string | null
          last_name?: string
          lead_id?: string | null
          metadata?: Json | null
          middle_name?: string | null
          mobile?: string | null
          org_id?: string
          phone?: string | null
          postal_code?: string | null
          prefix?: string | null
          state?: string | null
          suffix?: string | null
          tags?: string[] | null
          timezone?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contacts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      content_collections: {
        Row: {
          allow_comments: boolean | null
          content_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          display_config: Json | null
          id: string
          is_public: boolean | null
          meta_description: string | null
          meta_title: string | null
          name: string
          require_approval: boolean | null
          schema_config: Json | null
          site_id: string
          slug: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          allow_comments?: boolean | null
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          id?: string
          is_public?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name: string
          require_approval?: boolean | null
          schema_config?: Json | null
          site_id: string
          slug: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          allow_comments?: boolean | null
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          id?: string
          is_public?: boolean | null
          meta_description?: string | null
          meta_title?: string | null
          name?: string
          require_approval?: boolean | null
          schema_config?: Json | null
          site_id?: string
          slug?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_collections_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      content_items: {
        Row: {
          author_id: string | null
          canonical_url: string | null
          co_authors: string[] | null
          collection_id: string
          comment_count: number | null
          content: Json | null
          content_type: string | null
          created_at: string | null
          created_by: string | null
          excerpt: string | null
          expires_at: string | null
          featured_image_url: string | null
          id: string
          like_count: number | null
          published_at: string | null
          raw_content: string | null
          scheduled_for: string | null
          seo_description: string | null
          seo_keywords: string[] | null
          seo_title: string | null
          share_count: number | null
          site_id: string
          slug: string
          status: string | null
          title: string
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          author_id?: string | null
          canonical_url?: string | null
          co_authors?: string[] | null
          collection_id: string
          comment_count?: number | null
          content?: Json | null
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          expires_at?: string | null
          featured_image_url?: string | null
          id?: string
          like_count?: number | null
          published_at?: string | null
          raw_content?: string | null
          scheduled_for?: string | null
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          share_count?: number | null
          site_id: string
          slug: string
          status?: string | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          author_id?: string | null
          canonical_url?: string | null
          co_authors?: string[] | null
          collection_id?: string
          comment_count?: number | null
          content?: Json | null
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          expires_at?: string | null
          featured_image_url?: string | null
          id?: string
          like_count?: number | null
          published_at?: string | null
          raw_content?: string | null
          scheduled_for?: string | null
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          share_count?: number | null
          site_id?: string
          slug?: string
          status?: string | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "content_items_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "content_collections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_items_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      content_links: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          display_config: Json | null
          id: string
          link_type: string
          sort_order: number | null
          source_id: string
          source_type: string
          status: string | null
          target_id: string
          target_type: string
          title: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          id?: string
          link_type: string
          sort_order?: number | null
          source_id: string
          source_type: string
          status?: string | null
          target_id: string
          target_type: string
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          id?: string
          link_type?: string
          sort_order?: number | null
          source_id?: string
          source_type?: string
          status?: string | null
          target_id?: string
          target_type?: string
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      content_relationships: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          relationship_type: string
          sort_order: number | null
          source_content_id: string
          target_content_id: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          relationship_type: string
          sort_order?: number | null
          source_content_id: string
          target_content_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          relationship_type?: string
          sort_order?: number | null
          source_content_id?: string
          target_content_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_relationships_source_content_id_fkey"
            columns: ["source_content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_relationships_target_content_id_fkey"
            columns: ["target_content_id"]
            isOneToOne: false
            referencedRelation: "content_items"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_messages: {
        Row: {
          attachments: Json | null
          content: string
          content_type: string | null
          conversation_id: string
          created_at: string | null
          created_by: string | null
          id: string
          is_deleted: boolean | null
          is_edited: boolean | null
          mentions: string[] | null
          parent_message_id: string | null
          reactions: Json | null
          thread_id: string | null
          updated_at: string | null
        }
        Insert: {
          attachments?: Json | null
          content: string
          content_type?: string | null
          conversation_id: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          mentions?: string[] | null
          parent_message_id?: string | null
          reactions?: Json | null
          thread_id?: string | null
          updated_at?: string | null
        }
        Update: {
          attachments?: Json | null
          content?: string
          content_type?: string | null
          conversation_id?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          mentions?: string[] | null
          parent_message_id?: string | null
          reactions?: Json | null
          thread_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          joined_at: string | null
          last_read_at: string | null
          notifications_enabled: boolean | null
          role: string | null
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          joined_at?: string | null
          last_read_at?: string | null
          notifications_enabled?: boolean | null
          role?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          joined_at?: string | null
          last_read_at?: string | null
          notifications_enabled?: boolean | null
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          allow_guests: boolean | null
          conversation_type: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_private: boolean | null
          last_message_at: string | null
          message_count: number | null
          org_id: string
          participants: string[] | null
          status: string | null
          subject: string | null
          updated_at: string | null
        }
        Insert: {
          allow_guests?: boolean | null
          conversation_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_private?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          org_id: string
          participants?: string[] | null
          status?: string | null
          subject?: string | null
          updated_at?: string | null
        }
        Update: {
          allow_guests?: boolean | null
          conversation_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_private?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          org_id?: string
          participants?: string[] | null
          status?: string | null
          subject?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_events: {
        Row: {
          created_at: string | null
          event_data: Json | null
          event_name: string
          event_timestamp: string | null
          event_type: string
          funnel_id: string
          id: string
          revenue_value: number | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          event_data?: Json | null
          event_name: string
          event_timestamp?: string | null
          event_type: string
          funnel_id: string
          id?: string
          revenue_value?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_data?: Json | null
          event_name?: string
          event_timestamp?: string | null
          event_type?: string
          funnel_id?: string
          id?: string
          revenue_value?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_events_funnel_id_fkey"
            columns: ["funnel_id"]
            isOneToOne: false
            referencedRelation: "conversion_funnels"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_funnels: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          funnel_type: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          stages: Json
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          funnel_type?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          stages: Json
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          funnel_type?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          stages?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_funnels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversion_funnels_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversion_paths: {
        Row: {
          conversion_value: number | null
          created_at: string | null
          funnel_id: string
          id: string
          path_duration: number | null
          path_end_at: string | null
          path_events: Json
          path_start_at: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          conversion_value?: number | null
          created_at?: string | null
          funnel_id: string
          id?: string
          path_duration?: number | null
          path_end_at?: string | null
          path_events: Json
          path_start_at?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          conversion_value?: number | null
          created_at?: string | null
          funnel_id?: string
          id?: string
          path_duration?: number | null
          path_end_at?: string | null
          path_events?: Json
          path_start_at?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversion_paths_funnel_id_fkey"
            columns: ["funnel_id"]
            isOneToOne: false
            referencedRelation: "conversion_funnels"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_activities: {
        Row: {
          activity_date: string | null
          activity_type: string
          assigned_to: string | null
          completed_by: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          duration: number | null
          id: string
          lead_id: string | null
          metadata: Json | null
          org_id: string
          status: string | null
          subject: string
          updated_at: string | null
        }
        Insert: {
          activity_date?: string | null
          activity_type: string
          assigned_to?: string | null
          completed_by?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration?: number | null
          id?: string
          lead_id?: string | null
          metadata?: Json | null
          org_id: string
          status?: string | null
          subject: string
          updated_at?: string | null
        }
        Update: {
          activity_date?: string | null
          activity_type?: string
          assigned_to?: string | null
          completed_by?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration?: number | null
          id?: string
          lead_id?: string | null
          metadata?: Json | null
          org_id?: string
          status?: string | null
          subject?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_leads: {
        Row: {
          assigned_to: string | null
          company_name: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          email: string | null
          expected_close_date: string | null
          first_name: string | null
          id: string
          last_contacted_at: string | null
          last_name: string | null
          lead_number: string | null
          metadata: Json | null
          org_id: string
          phone: string | null
          pipeline_id: string
          source: string | null
          stage_id: string
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          value: number | null
        }
        Insert: {
          assigned_to?: string | null
          company_name?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          email?: string | null
          expected_close_date?: string | null
          first_name?: string | null
          id?: string
          last_contacted_at?: string | null
          last_name?: string | null
          lead_number?: string | null
          metadata?: Json | null
          org_id: string
          phone?: string | null
          pipeline_id: string
          source?: string | null
          stage_id: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          value?: number | null
        }
        Update: {
          assigned_to?: string | null
          company_name?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          email?: string | null
          expected_close_date?: string | null
          first_name?: string | null
          id?: string
          last_contacted_at?: string | null
          last_name?: string | null
          lead_number?: string | null
          metadata?: Json | null
          org_id?: string
          phone?: string | null
          pipeline_id?: string
          source?: string | null
          stage_id?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_leads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_leads_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_leads_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_leads_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "crm_pipeline_stages"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_pipeline_stages: {
        Row: {
          color: string | null
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          pipeline_id: string
          probability: number | null
          sort_order: number | null
          stage_type: string | null
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          pipeline_id: string
          probability?: number | null
          sort_order?: number | null
          stage_type?: string | null
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          pipeline_id?: string
          probability?: number | null
          sort_order?: number | null
          stage_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_pipeline_stages_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "crm_pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_pipelines: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          is_default: boolean | null
          name: string
          org_id: string
          pipeline_type: string | null
          stages: Json | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          name: string
          org_id: string
          pipeline_type?: string | null
          stages?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          name?: string
          org_id?: string
          pipeline_type?: string | null
          stages?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_pipelines_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_pipelines_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cron_jobs: {
        Row: {
          created_at: string | null
          created_by: string | null
          cron_expression: string
          description: string | null
          failure_count: number | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          last_run_status: string | null
          max_runtime: string | null
          name: string
          next_run_at: string | null
          org_id: string
          run_count: number | null
          success_count: number | null
          timezone: string | null
          updated_at: string | null
          workflow_id: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          cron_expression: string
          description?: string | null
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          max_runtime?: string | null
          name: string
          next_run_at?: string | null
          org_id: string
          run_count?: number | null
          success_count?: number | null
          timezone?: string | null
          updated_at?: string | null
          workflow_id?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string
          description?: string | null
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          max_runtime?: string | null
          name?: string
          next_run_at?: string | null
          org_id?: string
          run_count?: number | null
          success_count?: number | null
          timezone?: string | null
          updated_at?: string | null
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cron_jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cron_jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cron_jobs_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "automation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      currencies: {
        Row: {
          code: string
          created_at: string | null
          decimal_places: number | null
          id: string
          is_active: boolean | null
          name: string
          symbol: string | null
          updated_at: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          decimal_places?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          symbol?: string | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          decimal_places?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          symbol?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      dashboard_card_templates: {
        Row: {
          card_type: string
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_public: boolean | null
          name: string
          org_id: string
          template_config: Json
          updated_at: string | null
        }
        Insert: {
          card_type: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          name: string
          org_id: string
          template_config: Json
          updated_at?: string | null
        }
        Update: {
          card_type?: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
          org_id?: string
          template_config?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dashboard_card_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dashboard_card_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_cards: {
        Row: {
          card_config: Json | null
          created_at: string | null
          created_by: string | null
          dashboard_id: string | null
          height: number | null
          id: string
          is_visible: boolean | null
          position_x: number | null
          position_y: number | null
          query_config: Json | null
          refresh_interval: number | null
          template_id: string | null
          title: string
          updated_at: string | null
          width: number | null
        }
        Insert: {
          card_config?: Json | null
          created_at?: string | null
          created_by?: string | null
          dashboard_id?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          position_x?: number | null
          position_y?: number | null
          query_config?: Json | null
          refresh_interval?: number | null
          template_id?: string | null
          title: string
          updated_at?: string | null
          width?: number | null
        }
        Update: {
          card_config?: Json | null
          created_at?: string | null
          created_by?: string | null
          dashboard_id?: string | null
          height?: number | null
          id?: string
          is_visible?: boolean | null
          position_x?: number | null
          position_y?: number | null
          query_config?: Json | null
          refresh_interval?: number | null
          template_id?: string | null
          title?: string
          updated_at?: string | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dashboard_cards_dashboard_id_fkey"
            columns: ["dashboard_id"]
            isOneToOne: false
            referencedRelation: "analytics_dashboards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dashboard_cards_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "dashboard_card_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_widgets: {
        Row: {
          config: Json | null
          created_at: string | null
          created_by: string | null
          dashboard_id: string
          id: string
          is_visible: boolean | null
          name: string
          position: Json | null
          query: Json | null
          refresh_interval: number | null
          size: Json | null
          updated_at: string | null
          widget_type: string
        }
        Insert: {
          config?: Json | null
          created_at?: string | null
          created_by?: string | null
          dashboard_id: string
          id?: string
          is_visible?: boolean | null
          name: string
          position?: Json | null
          query?: Json | null
          refresh_interval?: number | null
          size?: Json | null
          updated_at?: string | null
          widget_type: string
        }
        Update: {
          config?: Json | null
          created_at?: string | null
          created_by?: string | null
          dashboard_id?: string
          id?: string
          is_visible?: boolean | null
          name?: string
          position?: Json | null
          query?: Json | null
          refresh_interval?: number | null
          size?: Json | null
          updated_at?: string | null
          widget_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "dashboard_widgets_dashboard_id_fkey"
            columns: ["dashboard_id"]
            isOneToOne: false
            referencedRelation: "analytics_dashboards"
            referencedColumns: ["id"]
          },
        ]
      }
      data_processing_activities: {
        Row: {
          created_at: string | null
          created_by: string | null
          data_categories: string[]
          data_subjects: string[]
          description: string | null
          id: string
          legal_basis: string
          name: string
          org_id: string
          purpose: string
          recipients: string[] | null
          retention_period: string | null
          security_measures: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          data_categories: string[]
          data_subjects: string[]
          description?: string | null
          id?: string
          legal_basis: string
          name: string
          org_id: string
          purpose: string
          recipients?: string[] | null
          retention_period?: string | null
          security_measures?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          data_categories?: string[]
          data_subjects?: string[]
          description?: string | null
          id?: string
          legal_basis?: string
          name?: string
          org_id?: string
          purpose?: string
          recipients?: string[] | null
          retention_period?: string | null
          security_measures?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "data_processing_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "data_processing_activities_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      data_subject_requests: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          id: string
          notes: string | null
          org_id: string
          received_at: string | null
          request_id: string
          request_type: string
          status: string | null
          subject_email: string | null
          subject_id: string | null
          subject_name: string | null
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          org_id: string
          received_at?: string | null
          request_id: string
          request_type: string
          status?: string | null
          subject_email?: string | null
          subject_id?: string | null
          subject_name?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          received_at?: string | null
          request_id?: string
          request_type?: string
          status?: string | null
          subject_email?: string | null
          subject_id?: string | null
          subject_name?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "data_subject_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "data_subject_requests_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_activity_log: {
        Row: {
          action: string
          created_at: string | null
          dealer_id: string
          details: Json | null
          id: string
          ip_address: unknown
          organization_id: string
          resource_id: string | null
          resource_type: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          dealer_id: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          organization_id: string
          resource_id?: string | null
          resource_type?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          dealer_id?: string
          details?: Json | null
          id?: string
          ip_address?: unknown
          organization_id?: string
          resource_id?: string | null
          resource_type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_activity_log_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_activity_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_activity_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_activity_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_blueprints: {
        Row: {
          auto_skus: Json | null
          created_at: string | null
          dealer_id: string
          file_name: string
          file_size: number | null
          file_url: string
          id: string
          notes: string | null
          organization_id: string
          parsed_data: Json | null
          project_id: string | null
          status: string | null
          updated_at: string | null
          uploaded_by: string | null
          version: number | null
        }
        Insert: {
          auto_skus?: Json | null
          created_at?: string | null
          dealer_id: string
          file_name: string
          file_size?: number | null
          file_url: string
          id?: string
          notes?: string | null
          organization_id: string
          parsed_data?: Json | null
          project_id?: string | null
          status?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          version?: number | null
        }
        Update: {
          auto_skus?: Json | null
          created_at?: string | null
          dealer_id?: string
          file_name?: string
          file_size?: number | null
          file_url?: string
          id?: string
          notes?: string | null
          organization_id?: string
          parsed_data?: Json | null
          project_id?: string | null
          status?: string | null
          updated_at?: string | null
          uploaded_by?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_blueprints_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_blueprints_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_blueprints_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_blueprints_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dealer_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_blueprints_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_customers: {
        Row: {
          address: Json | null
          contact_name: string | null
          created_at: string | null
          customer_type: string | null
          dealer_id: string
          email: string | null
          id: string
          name: string
          notes: string | null
          organization_id: string
          phone: string | null
          total_orders: number | null
          total_spent: number | null
          updated_at: string | null
        }
        Insert: {
          address?: Json | null
          contact_name?: string | null
          created_at?: string | null
          customer_type?: string | null
          dealer_id: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          organization_id: string
          phone?: string | null
          total_orders?: number | null
          total_spent?: number | null
          updated_at?: string | null
        }
        Update: {
          address?: Json | null
          contact_name?: string | null
          created_at?: string | null
          customer_type?: string | null
          dealer_id?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          organization_id?: string
          phone?: string | null
          total_orders?: number | null
          total_spent?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_customers_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_customers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_customers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_order_items: {
        Row: {
          created_at: string | null
          description: string
          id: string
          line_total: number | null
          order_id: string
          product_id: string | null
          quantity: number
          quantity_backordered: number | null
          quantity_shipped: number | null
          room: string | null
          sku: string
          sort_order: number | null
          specifications: Json | null
          status: string | null
          unit_cost: number | null
          unit_label: string | null
          unit_price: number
        }
        Insert: {
          created_at?: string | null
          description: string
          id?: string
          line_total?: number | null
          order_id: string
          product_id?: string | null
          quantity?: number
          quantity_backordered?: number | null
          quantity_shipped?: number | null
          room?: string | null
          sku: string
          sort_order?: number | null
          specifications?: Json | null
          status?: string | null
          unit_cost?: number | null
          unit_label?: string | null
          unit_price: number
        }
        Update: {
          created_at?: string | null
          description?: string
          id?: string
          line_total?: number | null
          order_id?: string
          product_id?: string | null
          quantity?: number
          quantity_backordered?: number | null
          quantity_shipped?: number | null
          room?: string | null
          sku?: string
          sort_order?: number | null
          specifications?: Json | null
          status?: string | null
          unit_cost?: number | null
          unit_label?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "dealer_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "dealer_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          balance_due: number | null
          completed_at: string | null
          created_at: string | null
          customer_id: string | null
          dealer_id: string
          delivered_at: string | null
          discount_amount: number | null
          id: string
          internal_notes: string | null
          invoice_url: string | null
          margin_amount: number | null
          metadata: Json | null
          notes: string | null
          order_number: string
          organization_id: string
          paid_amount: number | null
          payment_method: string | null
          payment_terms: string | null
          placed_by: string | null
          po_number: string | null
          project_id: string | null
          quote_id: string | null
          requested_date: string | null
          ship_to_address: Json
          ship_to_contact: string | null
          ship_to_phone: string | null
          shipment_type: Database["public"]["Enums"]["shipment_type"] | null
          shipped_at: string | null
          shipping_cost: number | null
          status: Database["public"]["Enums"]["dealer_order_status"] | null
          subtotal: number | null
          tax_amount: number | null
          total: number | null
          total_cost: number | null
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          balance_due?: number | null
          completed_at?: string | null
          created_at?: string | null
          customer_id?: string | null
          dealer_id: string
          delivered_at?: string | null
          discount_amount?: number | null
          id?: string
          internal_notes?: string | null
          invoice_url?: string | null
          margin_amount?: number | null
          metadata?: Json | null
          notes?: string | null
          order_number: string
          organization_id: string
          paid_amount?: number | null
          payment_method?: string | null
          payment_terms?: string | null
          placed_by?: string | null
          po_number?: string | null
          project_id?: string | null
          quote_id?: string | null
          requested_date?: string | null
          ship_to_address: Json
          ship_to_contact?: string | null
          ship_to_phone?: string | null
          shipment_type?: Database["public"]["Enums"]["shipment_type"] | null
          shipped_at?: string | null
          shipping_cost?: number | null
          status?: Database["public"]["Enums"]["dealer_order_status"] | null
          subtotal?: number | null
          tax_amount?: number | null
          total?: number | null
          total_cost?: number | null
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          balance_due?: number | null
          completed_at?: string | null
          created_at?: string | null
          customer_id?: string | null
          dealer_id?: string
          delivered_at?: string | null
          discount_amount?: number | null
          id?: string
          internal_notes?: string | null
          invoice_url?: string | null
          margin_amount?: number | null
          metadata?: Json | null
          notes?: string | null
          order_number?: string
          organization_id?: string
          paid_amount?: number | null
          payment_method?: string | null
          payment_terms?: string | null
          placed_by?: string | null
          po_number?: string | null
          project_id?: string | null
          quote_id?: string | null
          requested_date?: string | null
          ship_to_address?: Json
          ship_to_contact?: string | null
          ship_to_phone?: string | null
          shipment_type?: Database["public"]["Enums"]["shipment_type"] | null
          shipped_at?: string | null
          shipping_cost?: number | null
          status?: Database["public"]["Enums"]["dealer_order_status"] | null
          subtotal?: number | null
          tax_amount?: number | null
          total?: number | null
          total_cost?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_orders_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "dealer_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_placed_by_fkey"
            columns: ["placed_by"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dealer_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_orders_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "dealer_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_price_sheets: {
        Row: {
          base_discount_pct: number | null
          created_at: string | null
          effective_date: string
          expiry_date: string | null
          id: string
          is_active: boolean | null
          map_enforced: boolean | null
          name: string
          notes: string | null
          organization_id: string
          tier: Database["public"]["Enums"]["dealer_tier"]
          updated_at: string | null
        }
        Insert: {
          base_discount_pct?: number | null
          created_at?: string | null
          effective_date: string
          expiry_date?: string | null
          id?: string
          is_active?: boolean | null
          map_enforced?: boolean | null
          name: string
          notes?: string | null
          organization_id: string
          tier: Database["public"]["Enums"]["dealer_tier"]
          updated_at?: string | null
        }
        Update: {
          base_discount_pct?: number | null
          created_at?: string | null
          effective_date?: string
          expiry_date?: string | null
          id?: string
          is_active?: boolean | null
          map_enforced?: boolean | null
          name?: string
          notes?: string | null
          organization_id?: string
          tier?: Database["public"]["Enums"]["dealer_tier"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_price_sheets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_price_sheets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_product_prices: {
        Row: {
          created_at: string | null
          dealer_cost: number
          dealer_price: number
          id: string
          map_price: number | null
          msrp: number
          price_sheet_id: string
          product_id: string
          promo_end: string | null
          promo_price: number | null
          promo_start: string | null
          suggested_retail: number | null
          updated_at: string | null
          volume_breaks: Json | null
        }
        Insert: {
          created_at?: string | null
          dealer_cost: number
          dealer_price: number
          id?: string
          map_price?: number | null
          msrp: number
          price_sheet_id: string
          product_id: string
          promo_end?: string | null
          promo_price?: number | null
          promo_start?: string | null
          suggested_retail?: number | null
          updated_at?: string | null
          volume_breaks?: Json | null
        }
        Update: {
          created_at?: string | null
          dealer_cost?: number
          dealer_price?: number
          id?: string
          map_price?: number | null
          msrp?: number
          price_sheet_id?: string
          product_id?: string
          promo_end?: string | null
          promo_price?: number | null
          promo_start?: string | null
          suggested_retail?: number | null
          updated_at?: string | null
          volume_breaks?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_product_prices_price_sheet_id_fkey"
            columns: ["price_sheet_id"]
            isOneToOne: false
            referencedRelation: "dealer_price_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_projects: {
        Row: {
          created_at: string | null
          customer_id: string | null
          dealer_id: string
          description: string | null
          id: string
          metadata: Json | null
          name: string
          notes: string | null
          organization_id: string
          project_type: string | null
          site_address: Json
          site_contact: string | null
          site_phone: string | null
          start_date: string | null
          status: string | null
          target_date: string | null
          unit_count: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          customer_id?: string | null
          dealer_id: string
          description?: string | null
          id?: string
          metadata?: Json | null
          name: string
          notes?: string | null
          organization_id: string
          project_type?: string | null
          site_address: Json
          site_contact?: string | null
          site_phone?: string | null
          start_date?: string | null
          status?: string | null
          target_date?: string | null
          unit_count?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          customer_id?: string | null
          dealer_id?: string
          description?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          notes?: string | null
          organization_id?: string
          project_type?: string | null
          site_address?: Json
          site_contact?: string | null
          site_phone?: string | null
          start_date?: string | null
          status?: string | null
          target_date?: string | null
          unit_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_projects_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "dealer_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_projects_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_projects_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_projects_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_quote_items: {
        Row: {
          created_at: string | null
          dealer_sell_price: number | null
          description: string
          id: string
          line_total: number | null
          product_id: string | null
          quantity: number
          quote_id: string
          room: string | null
          sku: string
          sort_order: number | null
          specifications: Json | null
          unit_cost: number | null
          unit_label: string | null
          unit_price: number
        }
        Insert: {
          created_at?: string | null
          dealer_sell_price?: number | null
          description: string
          id?: string
          line_total?: number | null
          product_id?: string | null
          quantity?: number
          quote_id: string
          room?: string | null
          sku: string
          sort_order?: number | null
          specifications?: Json | null
          unit_cost?: number | null
          unit_label?: string | null
          unit_price: number
        }
        Update: {
          created_at?: string | null
          dealer_sell_price?: number | null
          description?: string
          id?: string
          line_total?: number | null
          product_id?: string | null
          quantity?: number
          quote_id?: string
          room?: string | null
          sku?: string
          sort_order?: number | null
          specifications?: Json | null
          unit_cost?: number | null
          unit_label?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "dealer_quote_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quote_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "dealer_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_quotes: {
        Row: {
          converted_order_id: string | null
          created_at: string | null
          created_by: string | null
          customer_id: string | null
          customer_name: string | null
          dealer_id: string
          discount_amount: number | null
          discount_pct: number | null
          id: string
          internal_notes: string | null
          margin_amount: number | null
          margin_pct: number | null
          notes: string | null
          organization_id: string
          pdf_url: string | null
          pricing_tier: Database["public"]["Enums"]["dealer_tier"] | null
          project_id: string | null
          quote_number: string
          ship_to_address: Json | null
          shipping: number | null
          status: Database["public"]["Enums"]["dealer_quote_status"] | null
          subtotal: number | null
          tax_amount: number | null
          tax_rate: number | null
          total: number | null
          total_cost: number | null
          updated_at: string | null
          valid_until: string | null
          version: number | null
        }
        Insert: {
          converted_order_id?: string | null
          created_at?: string | null
          created_by?: string | null
          customer_id?: string | null
          customer_name?: string | null
          dealer_id: string
          discount_amount?: number | null
          discount_pct?: number | null
          id?: string
          internal_notes?: string | null
          margin_amount?: number | null
          margin_pct?: number | null
          notes?: string | null
          organization_id: string
          pdf_url?: string | null
          pricing_tier?: Database["public"]["Enums"]["dealer_tier"] | null
          project_id?: string | null
          quote_number: string
          ship_to_address?: Json | null
          shipping?: number | null
          status?: Database["public"]["Enums"]["dealer_quote_status"] | null
          subtotal?: number | null
          tax_amount?: number | null
          tax_rate?: number | null
          total?: number | null
          total_cost?: number | null
          updated_at?: string | null
          valid_until?: string | null
          version?: number | null
        }
        Update: {
          converted_order_id?: string | null
          created_at?: string | null
          created_by?: string | null
          customer_id?: string | null
          customer_name?: string | null
          dealer_id?: string
          discount_amount?: number | null
          discount_pct?: number | null
          id?: string
          internal_notes?: string | null
          margin_amount?: number | null
          margin_pct?: number | null
          notes?: string | null
          organization_id?: string
          pdf_url?: string | null
          pricing_tier?: Database["public"]["Enums"]["dealer_tier"] | null
          project_id?: string | null
          quote_number?: string
          ship_to_address?: Json | null
          shipping?: number | null
          status?: Database["public"]["Enums"]["dealer_quote_status"] | null
          subtotal?: number | null
          tax_amount?: number | null
          tax_rate?: number | null
          total?: number | null
          total_cost?: number | null
          updated_at?: string | null
          valid_until?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_quotes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quotes_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "dealer_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quotes_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quotes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quotes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_quotes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dealer_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_rebate_ledger: {
        Row: {
          created_at: string | null
          dealer_id: string
          id: string
          organization_id: string
          paid_at: string | null
          payment_method: string | null
          payment_ref: string | null
          period: string
          program_id: string
          qualifying_purchases: number | null
          rebate_amount: number | null
          rebate_pct: number | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          dealer_id: string
          id?: string
          organization_id: string
          paid_at?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          period: string
          program_id: string
          qualifying_purchases?: number | null
          rebate_amount?: number | null
          rebate_pct?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dealer_id?: string
          id?: string
          organization_id?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          period?: string
          program_id?: string
          qualifying_purchases?: number | null
          rebate_amount?: number | null
          rebate_pct?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_rebate_ledger_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_rebate_ledger_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_rebate_ledger_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_rebate_ledger_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "dealer_rebate_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_rebate_programs: {
        Row: {
          created_at: string | null
          description: string | null
          eligible_products: string[] | null
          eligible_tiers: Database["public"]["Enums"]["dealer_tier"][] | null
          id: string
          is_active: boolean | null
          name: string
          organization_id: string
          period_end: string
          period_start: string
          tiers: Json
          type: Database["public"]["Enums"]["rebate_type"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          eligible_products?: string[] | null
          eligible_tiers?: Database["public"]["Enums"]["dealer_tier"][] | null
          id?: string
          is_active?: boolean | null
          name: string
          organization_id: string
          period_end: string
          period_start: string
          tiers: Json
          type: Database["public"]["Enums"]["rebate_type"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          eligible_products?: string[] | null
          eligible_tiers?: Database["public"]["Enums"]["dealer_tier"][] | null
          id?: string
          is_active?: boolean | null
          name?: string
          organization_id?: string
          period_end?: string
          period_start?: string
          tiers?: Json
          type?: Database["public"]["Enums"]["rebate_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_rebate_programs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_rebate_programs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_saved_layouts: {
        Row: {
          created_at: string | null
          created_by: string | null
          dealer_id: string
          description: string | null
          estimated_cost: number | null
          estimated_price: number | null
          id: string
          layout_data: Json
          name: string
          product_ids: string[] | null
          room_type: string | null
          updated_at: string | null
          use_count: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          dealer_id: string
          description?: string | null
          estimated_cost?: number | null
          estimated_price?: number | null
          id?: string
          layout_data: Json
          name: string
          product_ids?: string[] | null
          room_type?: string | null
          updated_at?: string | null
          use_count?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          dealer_id?: string
          description?: string | null
          estimated_cost?: number | null
          estimated_price?: number | null
          id?: string
          layout_data?: Json
          name?: string
          product_ids?: string[] | null
          room_type?: string | null
          updated_at?: string | null
          use_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_saved_layouts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_saved_layouts_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_shipments: {
        Row: {
          actual_delivery: string | null
          actual_ship_date: string | null
          carrier: string | null
          created_at: string | null
          dealer_id: string
          delivery_instructions: string | null
          delivery_photo_url: string | null
          estimated_delivery: string | null
          estimated_ship_date: string | null
          id: string
          items: Json | null
          notes: string | null
          order_id: string
          organization_id: string
          origin_warehouse: string | null
          package_count: number | null
          proof_of_delivery_url: string | null
          qr_confirmation: string | null
          received_by: string | null
          ship_from: Json | null
          ship_to: Json
          shipment_number: string
          shipment_type: Database["public"]["Enums"]["shipment_type"] | null
          signature_url: string | null
          status: string | null
          total_weight: number | null
          tracking_number: string | null
          tracking_url: string | null
          updated_at: string | null
        }
        Insert: {
          actual_delivery?: string | null
          actual_ship_date?: string | null
          carrier?: string | null
          created_at?: string | null
          dealer_id: string
          delivery_instructions?: string | null
          delivery_photo_url?: string | null
          estimated_delivery?: string | null
          estimated_ship_date?: string | null
          id?: string
          items?: Json | null
          notes?: string | null
          order_id: string
          organization_id: string
          origin_warehouse?: string | null
          package_count?: number | null
          proof_of_delivery_url?: string | null
          qr_confirmation?: string | null
          received_by?: string | null
          ship_from?: Json | null
          ship_to: Json
          shipment_number: string
          shipment_type?: Database["public"]["Enums"]["shipment_type"] | null
          signature_url?: string | null
          status?: string | null
          total_weight?: number | null
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string | null
        }
        Update: {
          actual_delivery?: string | null
          actual_ship_date?: string | null
          carrier?: string | null
          created_at?: string | null
          dealer_id?: string
          delivery_instructions?: string | null
          delivery_photo_url?: string | null
          estimated_delivery?: string | null
          estimated_ship_date?: string | null
          id?: string
          items?: Json | null
          notes?: string | null
          order_id?: string
          organization_id?: string
          origin_warehouse?: string | null
          package_count?: number | null
          proof_of_delivery_url?: string | null
          qr_confirmation?: string | null
          received_by?: string | null
          ship_from?: Json | null
          ship_to?: Json
          shipment_number?: string
          shipment_type?: Database["public"]["Enums"]["shipment_type"] | null
          signature_url?: string | null
          status?: string | null
          total_weight?: number | null
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_shipments_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "dealer_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_shipments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_shipments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_support_tickets: {
        Row: {
          assigned_to: string | null
          category: string | null
          created_at: string | null
          created_by: string | null
          dealer_id: string
          id: string
          messages: Json | null
          organization_id: string
          priority: string | null
          related_order_id: string | null
          status: string | null
          subject: string
          ticket_number: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          dealer_id: string
          id?: string
          messages?: Json | null
          organization_id: string
          priority?: string | null
          related_order_id?: string | null
          status?: string | null
          subject: string
          ticket_number: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          dealer_id?: string
          id?: string
          messages?: Json | null
          organization_id?: string
          priority?: string | null
          related_order_id?: string | null
          status?: string | null
          subject?: string
          ticket_number?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dealer_support_tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_support_tickets_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "dealer_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_support_tickets_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_support_tickets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_support_tickets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_support_tickets_related_order_id_fkey"
            columns: ["related_order_id"]
            isOneToOne: false
            referencedRelation: "dealer_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_users: {
        Row: {
          created_at: string | null
          dealer_id: string
          email: string
          first_name: string | null
          id: string
          is_active: boolean | null
          last_login_at: string | null
          last_name: string | null
          organization_id: string
          permissions: Json | null
          phone: string | null
          portal_role: string | null
          role: Database["public"]["Enums"]["dealer_role"] | null
          title: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          dealer_id: string
          email: string
          first_name?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          last_name?: string | null
          organization_id: string
          permissions?: Json | null
          phone?: string | null
          portal_role?: string | null
          role?: Database["public"]["Enums"]["dealer_role"] | null
          title?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          dealer_id?: string
          email?: string
          first_name?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          last_name?: string | null
          organization_id?: string
          permissions?: Json | null
          phone?: string | null
          portal_role?: string | null
          role?: Database["public"]["Enums"]["dealer_role"] | null
          title?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dealer_users_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_users_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealer_users_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dealers: {
        Row: {
          annual_revenue_range: string | null
          approved_at: string | null
          approved_by: string | null
          billing_address: Json | null
          business_type: string | null
          created_at: string | null
          credit_limit: number | null
          credit_used: number | null
          dealer_type: string | null
          discount_pct: number | null
          email: string
          id: string
          last_order_date: string | null
          legal_name: string | null
          lifetime_purchases: number | null
          name: string
          notes: string | null
          organization_id: string
          payment_terms: string | null
          phone: string | null
          pricing_override: Json | null
          primary_contact: string | null
          product_lines: string[] | null
          sales_rep_id: string | null
          settings: Json | null
          shipping_address: Json | null
          slug: string
          status: Database["public"]["Enums"]["dealer_status"] | null
          tax_exempt: boolean | null
          tax_exempt_cert: string | null
          tax_id: string | null
          territory: string[] | null
          tier: Database["public"]["Enums"]["dealer_tier"] | null
          total_orders: number | null
          updated_at: string | null
          website: string | null
          years_in_business: number | null
          ytd_purchases: number | null
        }
        Insert: {
          annual_revenue_range?: string | null
          approved_at?: string | null
          approved_by?: string | null
          billing_address?: Json | null
          business_type?: string | null
          created_at?: string | null
          credit_limit?: number | null
          credit_used?: number | null
          dealer_type?: string | null
          discount_pct?: number | null
          email: string
          id?: string
          last_order_date?: string | null
          legal_name?: string | null
          lifetime_purchases?: number | null
          name: string
          notes?: string | null
          organization_id: string
          payment_terms?: string | null
          phone?: string | null
          pricing_override?: Json | null
          primary_contact?: string | null
          product_lines?: string[] | null
          sales_rep_id?: string | null
          settings?: Json | null
          shipping_address?: Json | null
          slug: string
          status?: Database["public"]["Enums"]["dealer_status"] | null
          tax_exempt?: boolean | null
          tax_exempt_cert?: string | null
          tax_id?: string | null
          territory?: string[] | null
          tier?: Database["public"]["Enums"]["dealer_tier"] | null
          total_orders?: number | null
          updated_at?: string | null
          website?: string | null
          years_in_business?: number | null
          ytd_purchases?: number | null
        }
        Update: {
          annual_revenue_range?: string | null
          approved_at?: string | null
          approved_by?: string | null
          billing_address?: Json | null
          business_type?: string | null
          created_at?: string | null
          credit_limit?: number | null
          credit_used?: number | null
          dealer_type?: string | null
          discount_pct?: number | null
          email?: string
          id?: string
          last_order_date?: string | null
          legal_name?: string | null
          lifetime_purchases?: number | null
          name?: string
          notes?: string | null
          organization_id?: string
          payment_terms?: string | null
          phone?: string | null
          pricing_override?: Json | null
          primary_contact?: string | null
          product_lines?: string[] | null
          sales_rep_id?: string | null
          settings?: Json | null
          shipping_address?: Json | null
          slug?: string
          status?: Database["public"]["Enums"]["dealer_status"] | null
          tax_exempt?: boolean | null
          tax_exempt_cert?: string | null
          tax_id?: string | null
          territory?: string[] | null
          tier?: Database["public"]["Enums"]["dealer_tier"] | null
          total_orders?: number | null
          updated_at?: string | null
          website?: string | null
          years_in_business?: number | null
          ytd_purchases?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dealers_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dealers_sales_rep_id_fkey"
            columns: ["sales_rep_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      dev_logs: {
        Row: {
          category: string | null
          context_data: Json | null
          created_at: string | null
          id: string
          log_level: string
          log_source: string
          message: string
          org_id: string
          session_id: string | null
          tags: string[] | null
          timestamp: string | null
          user_id: string | null
        }
        Insert: {
          category?: string | null
          context_data?: Json | null
          created_at?: string | null
          id?: string
          log_level: string
          log_source: string
          message: string
          org_id: string
          session_id?: string | null
          tags?: string[] | null
          timestamp?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          context_data?: Json | null
          created_at?: string | null
          id?: string
          log_level?: string
          log_source?: string
          message?: string
          org_id?: string
          session_id?: string | null
          tags?: string[] | null
          timestamp?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dev_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dev_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      dev_tool_executions: {
        Row: {
          completed_at: string | null
          created_at: string | null
          environment: string | null
          error_message: string | null
          execution_id: string
          execution_time: number | null
          exit_code: number | null
          id: string
          output: string | null
          parameters: Json | null
          started_at: string | null
          status: string | null
          tool_id: string
          user_id: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          environment?: string | null
          error_message?: string | null
          execution_id: string
          execution_time?: number | null
          exit_code?: number | null
          id?: string
          output?: string | null
          parameters?: Json | null
          started_at?: string | null
          status?: string | null
          tool_id: string
          user_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          environment?: string | null
          error_message?: string | null
          execution_id?: string
          execution_time?: number | null
          exit_code?: number | null
          id?: string
          output?: string | null
          parameters?: Json | null
          started_at?: string | null
          status?: string | null
          tool_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dev_tool_executions_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: false
            referencedRelation: "dev_tools"
            referencedColumns: ["id"]
          },
        ]
      }
      dev_tools: {
        Row: {
          allowed_roles: string[] | null
          category: string | null
          command: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_public: boolean | null
          last_used_at: string | null
          name: string
          org_id: string
          parameters: Json | null
          required_params: string[] | null
          slug: string
          tags: string[] | null
          tool_type: string
          updated_at: string | null
          usage_count: number | null
        }
        Insert: {
          allowed_roles?: string[] | null
          category?: string | null
          command: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          last_used_at?: string | null
          name: string
          org_id: string
          parameters?: Json | null
          required_params?: string[] | null
          slug: string
          tags?: string[] | null
          tool_type: string
          updated_at?: string | null
          usage_count?: number | null
        }
        Update: {
          allowed_roles?: string[] | null
          category?: string | null
          command?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          last_used_at?: string | null
          name?: string
          org_id?: string
          parameters?: Json | null
          required_params?: string[] | null
          slug?: string
          tags?: string[] | null
          tool_type?: string
          updated_at?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dev_tools_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dev_tools_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_article_versions: {
        Row: {
          article_id: string
          change_summary: string | null
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          title: string
          version_number: number
        }
        Insert: {
          article_id: string
          change_summary?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          title: string
          version_number: number
        }
        Update: {
          article_id?: string
          change_summary?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          title?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "doc_article_versions_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "doc_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_articles: {
        Row: {
          allow_comments: boolean | null
          article_type: string | null
          category_id: string | null
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          estimated_reading_time: number | null
          excerpt: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          like_count: number | null
          org_id: string
          seo_description: string | null
          seo_keywords: string[] | null
          seo_title: string | null
          slug: string
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          version: number | null
          view_count: number | null
        }
        Insert: {
          allow_comments?: boolean | null
          article_type?: string | null
          category_id?: string | null
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          estimated_reading_time?: number | null
          excerpt?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          like_count?: number | null
          org_id: string
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          slug: string
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          version?: number | null
          view_count?: number | null
        }
        Update: {
          allow_comments?: boolean | null
          article_type?: string | null
          category_id?: string | null
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          estimated_reading_time?: number | null
          excerpt?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          like_count?: number | null
          org_id?: string
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          slug?: string
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          version?: number | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_articles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "doc_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_articles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_articles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_attachments: {
        Row: {
          article_id: string
          created_at: string | null
          created_by: string | null
          description: string | null
          file_size: number | null
          file_url: string
          filename: string
          id: string
          mime_type: string | null
        }
        Insert: {
          article_id: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          file_url: string
          filename: string
          id?: string
          mime_type?: string | null
        }
        Update: {
          article_id?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          file_url?: string
          filename?: string
          id?: string
          mime_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_attachments_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "doc_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_categories: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          depth: number | null
          description: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          parent_id: string | null
          path: string | null
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          parent_id?: string | null
          path?: string | null
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          parent_id?: string | null
          path?: string | null
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "doc_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          content: string | null
          embedding: string | null
          id: number
          metadata: Json | null
        }
        Insert: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Update: {
          content?: string | null
          embedding?: string | null
          id?: number
          metadata?: Json | null
        }
        Relationships: []
      }
      edge_function_deployments: {
        Row: {
          build_duration: number | null
          build_log: string | null
          created_at: string | null
          created_by: string | null
          deployed_at: string | null
          deployment_config: Json | null
          deployment_id: string
          deployment_size: number | null
          environment: string | null
          function_id: string
          id: string
          source_code_hash: string | null
          status: string | null
          version: string
        }
        Insert: {
          build_duration?: number | null
          build_log?: string | null
          created_at?: string | null
          created_by?: string | null
          deployed_at?: string | null
          deployment_config?: Json | null
          deployment_id: string
          deployment_size?: number | null
          environment?: string | null
          function_id: string
          id?: string
          source_code_hash?: string | null
          status?: string | null
          version: string
        }
        Update: {
          build_duration?: number | null
          build_log?: string | null
          created_at?: string | null
          created_by?: string | null
          deployed_at?: string | null
          deployment_config?: Json | null
          deployment_id?: string
          deployment_size?: number | null
          environment?: string | null
          function_id?: string
          id?: string
          source_code_hash?: string | null
          status?: string | null
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "edge_function_deployments_function_id_fkey"
            columns: ["function_id"]
            isOneToOne: false
            referencedRelation: "edge_functions"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_function_logs: {
        Row: {
          created_at: string | null
          deployment_id: string | null
          error_message: string | null
          error_type: string | null
          execution_id: string | null
          execution_time: number | null
          function_id: string
          http_method: string | null
          id: string
          log_level: string | null
          log_message: string | null
          memory_used: number | null
          request_body: string | null
          request_headers: Json | null
          request_id: string | null
          request_path: string | null
          response_body: string | null
          response_headers: Json | null
          response_status: number | null
          stack_trace: string | null
        }
        Insert: {
          created_at?: string | null
          deployment_id?: string | null
          error_message?: string | null
          error_type?: string | null
          execution_id?: string | null
          execution_time?: number | null
          function_id: string
          http_method?: string | null
          id?: string
          log_level?: string | null
          log_message?: string | null
          memory_used?: number | null
          request_body?: string | null
          request_headers?: Json | null
          request_id?: string | null
          request_path?: string | null
          response_body?: string | null
          response_headers?: Json | null
          response_status?: number | null
          stack_trace?: string | null
        }
        Update: {
          created_at?: string | null
          deployment_id?: string | null
          error_message?: string | null
          error_type?: string | null
          execution_id?: string | null
          execution_time?: number | null
          function_id?: string
          http_method?: string | null
          id?: string
          log_level?: string | null
          log_message?: string | null
          memory_used?: number | null
          request_body?: string | null
          request_headers?: Json | null
          request_id?: string | null
          request_path?: string | null
          response_body?: string | null
          response_headers?: Json | null
          response_status?: number | null
          stack_trace?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "edge_function_logs_deployment_id_fkey"
            columns: ["deployment_id"]
            isOneToOne: false
            referencedRelation: "edge_function_deployments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "edge_function_logs_function_id_fkey"
            columns: ["function_id"]
            isOneToOne: false
            referencedRelation: "edge_functions"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_functions: {
        Row: {
          allowed_origins: string[] | null
          average_duration: number | null
          cold_start_optimization: boolean | null
          concurrent_executions: number | null
          created_at: string | null
          created_by: string | null
          dependencies: Json | null
          deployed_at: string | null
          description: string | null
          entry_point: string | null
          environment_variables: Json | null
          error_count: number | null
          id: string
          invocation_count: number | null
          is_public: boolean | null
          language: string | null
          last_invoked_at: string | null
          memory_limit: number | null
          name: string
          org_id: string
          requires_auth: boolean | null
          runtime: string | null
          slug: string
          source_code: string
          status: string | null
          timeout: number | null
          updated_at: string | null
          updated_by: string | null
          version: string | null
        }
        Insert: {
          allowed_origins?: string[] | null
          average_duration?: number | null
          cold_start_optimization?: boolean | null
          concurrent_executions?: number | null
          created_at?: string | null
          created_by?: string | null
          dependencies?: Json | null
          deployed_at?: string | null
          description?: string | null
          entry_point?: string | null
          environment_variables?: Json | null
          error_count?: number | null
          id?: string
          invocation_count?: number | null
          is_public?: boolean | null
          language?: string | null
          last_invoked_at?: string | null
          memory_limit?: number | null
          name: string
          org_id: string
          requires_auth?: boolean | null
          runtime?: string | null
          slug: string
          source_code: string
          status?: string | null
          timeout?: number | null
          updated_at?: string | null
          updated_by?: string | null
          version?: string | null
        }
        Update: {
          allowed_origins?: string[] | null
          average_duration?: number | null
          cold_start_optimization?: boolean | null
          concurrent_executions?: number | null
          created_at?: string | null
          created_by?: string | null
          dependencies?: Json | null
          deployed_at?: string | null
          description?: string | null
          entry_point?: string | null
          environment_variables?: Json | null
          error_count?: number | null
          id?: string
          invocation_count?: number | null
          is_public?: boolean | null
          language?: string | null
          last_invoked_at?: string | null
          memory_limit?: number | null
          name?: string
          org_id?: string
          requires_auth?: boolean | null
          runtime?: string | null
          slug?: string
          source_code?: string
          status?: string | null
          timeout?: number | null
          updated_at?: string | null
          updated_by?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "edge_functions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "edge_functions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          created_at: string | null
          created_by: string | null
          html_content: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          subject: string
          template_type: string | null
          text_content: string | null
          updated_at: string | null
          usage_count: number | null
          variables: Json | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          html_content?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          subject: string
          template_type?: string | null
          text_content?: string | null
          updated_at?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          html_content?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          subject?: string
          template_type?: string | null
          text_content?: string | null
          updated_at?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "email_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      environment_configs: {
        Row: {
          config_data: Json
          created_at: string | null
          created_by: string | null
          description: string | null
          environment_name: string
          environment_type: string | null
          id: string
          is_active: boolean | null
          is_default: boolean | null
          org_id: string
          updated_at: string | null
        }
        Insert: {
          config_data: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          environment_name: string
          environment_type?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          org_id: string
          updated_at?: string | null
        }
        Update: {
          config_data?: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          environment_name?: string
          environment_type?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "environment_configs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "environment_configs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      event_categories: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          name: string
          org_id: string
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          org_id: string
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      event_hook_executions: {
        Row: {
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          event_data: Json | null
          execution_id: string
          execution_time: number | null
          hook_id: string
          id: string
          next_retry_at: string | null
          response_data: Json | null
          retry_count: number | null
          started_at: string | null
          status: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          event_data?: Json | null
          execution_id: string
          execution_time?: number | null
          hook_id: string
          id?: string
          next_retry_at?: string | null
          response_data?: Json | null
          retry_count?: number | null
          started_at?: string | null
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          event_data?: Json | null
          execution_id?: string
          execution_time?: number | null
          hook_id?: string
          id?: string
          next_retry_at?: string | null
          response_data?: Json | null
          retry_count?: number | null
          started_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_hook_executions_hook_id_fkey"
            columns: ["hook_id"]
            isOneToOne: false
            referencedRelation: "event_hooks"
            referencedColumns: ["id"]
          },
        ]
      }
      event_hooks: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          event_filters: Json | null
          event_source: string
          event_type: string
          failure_count: number | null
          id: string
          is_active: boolean | null
          last_triggered_at: string | null
          max_retries: number | null
          name: string
          org_id: string
          priority: number | null
          retry_delay: string | null
          success_count: number | null
          target_config: Json | null
          target_type: string
          trigger_count: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          event_filters?: Json | null
          event_source: string
          event_type: string
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          max_retries?: number | null
          name: string
          org_id: string
          priority?: number | null
          retry_delay?: string | null
          success_count?: number | null
          target_config?: Json | null
          target_type: string
          trigger_count?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          event_filters?: Json | null
          event_source?: string
          event_type?: string
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_triggered_at?: string | null
          max_retries?: number | null
          name?: string
          org_id?: string
          priority?: number | null
          retry_delay?: string | null
          success_count?: number | null
          target_config?: Json | null
          target_type?: string
          trigger_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_hooks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_hooks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      event_rsvps: {
        Row: {
          created_at: string | null
          event_id: string
          id: string
          notes: string | null
          response: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          event_id: string
          id?: string
          notes?: string | null
          response: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          event_id?: string
          id?: string
          notes?: string | null
          response?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_sessions: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          end_time: string
          event_id: string
          id: string
          speaker_bio: string | null
          speaker_name: string | null
          start_time: string
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time: string
          event_id: string
          id?: string
          speaker_bio?: string | null
          speaker_name?: string | null
          start_time: string
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_time?: string
          event_id?: string
          id?: string
          speaker_bio?: string | null
          speaker_name?: string | null
          start_time?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_sessions_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          attendee_count: number | null
          category_id: string | null
          cover_image_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          end_date: string
          id: string
          is_public: boolean | null
          location_details: string | null
          location_type: string | null
          max_attendees: number | null
          org_id: string
          requires_approval: boolean | null
          slug: string
          start_date: string
          status: string | null
          tags: string[] | null
          timezone: string | null
          title: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          attendee_count?: number | null
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date: string
          id?: string
          is_public?: boolean | null
          location_details?: string | null
          location_type?: string | null
          max_attendees?: number | null
          org_id: string
          requires_approval?: boolean | null
          slug: string
          start_date: string
          status?: string | null
          tags?: string[] | null
          timezone?: string | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          attendee_count?: number | null
          category_id?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string
          id?: string
          is_public?: boolean | null
          location_details?: string | null
          location_type?: string | null
          max_attendees?: number | null
          org_id?: string
          requires_approval?: boolean | null
          slug?: string
          start_date?: string
          status?: string | null
          tags?: string[] | null
          timezone?: string | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "events_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "event_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_categories: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          parent_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          parent_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          parent_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string
          expense_date: string
          expense_number: string | null
          expense_type: string | null
          id: string
          metadata: Json | null
          org_id: string
          receipt_url: string | null
          status: string | null
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description: string
          expense_date: string
          expense_number?: string | null
          expense_type?: string | null
          id?: string
          metadata?: Json | null
          org_id: string
          receipt_url?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string
          expense_date?: string
          expense_number?: string | null
          expense_type?: string | null
          id?: string
          metadata?: Json | null
          org_id?: string
          receipt_url?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      export_jobs: {
        Row: {
          completed_at: string | null
          created_at: string | null
          created_by: string | null
          data_source: string
          description: string | null
          error_message: string | null
          expires_at: string | null
          export_type: string
          file_path: string | null
          file_size: number | null
          format_config: Json | null
          id: string
          includes_headers: boolean | null
          name: string
          org_id: string
          query_config: Json | null
          record_count: number | null
          started_at: string | null
          status: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          data_source: string
          description?: string | null
          error_message?: string | null
          expires_at?: string | null
          export_type: string
          file_path?: string | null
          file_size?: number | null
          format_config?: Json | null
          id?: string
          includes_headers?: boolean | null
          name: string
          org_id: string
          query_config?: Json | null
          record_count?: number | null
          started_at?: string | null
          status?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          data_source?: string
          description?: string | null
          error_message?: string | null
          expires_at?: string | null
          export_type?: string
          file_path?: string | null
          file_size?: number | null
          format_config?: Json | null
          id?: string
          includes_headers?: boolean | null
          name?: string
          org_id?: string
          query_config?: Json | null
          record_count?: number | null
          started_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "export_jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_jobs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      export_templates: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_public: boolean | null
          name: string
          org_id: string
          template_config: Json
          updated_at: string | null
          usage_count: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          name: string
          org_id: string
          template_config: Json
          updated_at?: string | null
          usage_count?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
          org_id?: string
          template_config?: Json
          updated_at?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "export_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "export_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_categories: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "faq_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faq_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_feedback: {
        Row: {
          created_at: string | null
          faq_id: string
          feedback_text: string | null
          id: string
          ip_address: unknown
          is_helpful: boolean
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          faq_id: string
          feedback_text?: string | null
          id?: string
          ip_address?: unknown
          is_helpful: boolean
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          faq_id?: string
          feedback_text?: string | null
          id?: string
          ip_address?: unknown
          is_helpful?: boolean
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "faq_feedback_faq_id_fkey"
            columns: ["faq_id"]
            isOneToOne: false
            referencedRelation: "faq_items"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_items: {
        Row: {
          answer: string
          category_id: string | null
          created_at: string | null
          created_by: string | null
          helpful_count: number | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          not_helpful_count: number | null
          org_id: string
          question: string
          sort_order: number | null
          tags: string[] | null
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          answer: string
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          helpful_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          not_helpful_count?: number | null
          org_id: string
          question: string
          sort_order?: number | null
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          answer?: string
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          helpful_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          not_helpful_count?: number | null
          org_id?: string
          question?: string
          sort_order?: number | null
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "faq_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "faq_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faq_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "faq_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flag_evaluations: {
        Row: {
          client_sdk: string | null
          context_data: Json | null
          created_at: string | null
          evaluated_at: string | null
          flag_id: string
          flag_value: Json
          id: string
          rule_matched: string | null
          user_id: string | null
        }
        Insert: {
          client_sdk?: string | null
          context_data?: Json | null
          created_at?: string | null
          evaluated_at?: string | null
          flag_id: string
          flag_value: Json
          id?: string
          rule_matched?: string | null
          user_id?: string | null
        }
        Update: {
          client_sdk?: string | null
          context_data?: Json | null
          created_at?: string | null
          evaluated_at?: string | null
          flag_id?: string
          flag_value?: Json
          id?: string
          rule_matched?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feature_flag_evaluations_flag_id_fkey"
            columns: ["flag_id"]
            isOneToOne: false
            referencedRelation: "feature_flags"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flag_overrides: {
        Row: {
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          flag_id: string
          id: string
          override_value: Json
          reason: string | null
          target_id: string
          target_type: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          flag_id: string
          id?: string
          override_value: Json
          reason?: string | null
          target_id: string
          target_type: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          flag_id?: string
          id?: string
          override_value?: Json
          reason?: string | null
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "feature_flag_overrides_flag_id_fkey"
            columns: ["flag_id"]
            isOneToOne: false
            referencedRelation: "feature_flags"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flags: {
        Row: {
          category: string | null
          created_at: string | null
          created_by: string | null
          default_value: Json | null
          description: string | null
          evaluation_count: number | null
          expires_at: string | null
          flag_type: string | null
          id: string
          is_active: boolean | null
          is_permanent: boolean | null
          key: string
          last_evaluated_at: string | null
          name: string
          org_id: string
          rollout_percentage: number | null
          tags: string[] | null
          targeting_rules: Json | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          default_value?: Json | null
          description?: string | null
          evaluation_count?: number | null
          expires_at?: string | null
          flag_type?: string | null
          id?: string
          is_active?: boolean | null
          is_permanent?: boolean | null
          key: string
          last_evaluated_at?: string | null
          name: string
          org_id: string
          rollout_percentage?: number | null
          tags?: string[] | null
          targeting_rules?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          default_value?: Json | null
          description?: string | null
          evaluation_count?: number | null
          expires_at?: string | null
          flag_type?: string | null
          id?: string
          is_active?: boolean | null
          is_permanent?: boolean | null
          key?: string
          last_evaluated_at?: string | null
          name?: string
          org_id?: string
          rollout_percentage?: number | null
          tags?: string[] | null
          targeting_rules?: Json | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feature_flags_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feature_flags_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_accounts: {
        Row: {
          account_code: string
          account_name: string
          account_number: string | null
          account_subtype: string | null
          account_type: string
          balance: number | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string | null
          id: string
          is_active: boolean | null
          org_id: string
          updated_at: string | null
        }
        Insert: {
          account_code: string
          account_name: string
          account_number?: string | null
          account_subtype?: string | null
          account_type: string
          balance?: number | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          org_id: string
          updated_at?: string | null
        }
        Update: {
          account_code?: string
          account_name?: string
          account_number?: string | null
          account_subtype?: string | null
          account_type?: string
          balance?: number | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financial_accounts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_accounts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_transactions: {
        Row: {
          amount: number
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string
          id: string
          metadata: Json | null
          org_id: string
          reference_number: string | null
          transaction_date: string
          transaction_id: string
          transaction_type: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description: string
          id?: string
          metadata?: Json | null
          org_id: string
          reference_number?: string | null
          transaction_date: string
          transaction_id: string
          transaction_type: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string
          id?: string
          metadata?: Json | null
          org_id?: string
          reference_number?: string | null
          transaction_date?: string
          transaction_id?: string
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      form_instances: {
        Row: {
          allow_multiple_submissions: boolean | null
          builder_id: string
          collect_ip: boolean | null
          created_at: string | null
          created_by: string | null
          error_message: string | null
          fields: Json | null
          form_config: Json
          form_name: string
          id: string
          page_id: string | null
          redirect_url: string | null
          require_authentication: boolean | null
          site_id: string | null
          submit_action: string | null
          success_message: string | null
          updated_at: string | null
        }
        Insert: {
          allow_multiple_submissions?: boolean | null
          builder_id: string
          collect_ip?: boolean | null
          created_at?: string | null
          created_by?: string | null
          error_message?: string | null
          fields?: Json | null
          form_config: Json
          form_name: string
          id?: string
          page_id?: string | null
          redirect_url?: string | null
          require_authentication?: boolean | null
          site_id?: string | null
          submit_action?: string | null
          success_message?: string | null
          updated_at?: string | null
        }
        Update: {
          allow_multiple_submissions?: boolean | null
          builder_id?: string
          collect_ip?: boolean | null
          created_at?: string | null
          created_by?: string | null
          error_message?: string | null
          fields?: Json | null
          form_config?: Json
          form_name?: string
          id?: string
          page_id?: string | null
          redirect_url?: string | null
          require_authentication?: boolean | null
          site_id?: string | null
          submit_action?: string | null
          success_message?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_instances_builder_id_fkey"
            columns: ["builder_id"]
            isOneToOne: false
            referencedRelation: "builders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      fulfillment_centers: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          available_capacity: number | null
          center_type: string | null
          city: string | null
          code: string
          country: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          postal_code: string | null
          state: string | null
          total_capacity: number | null
          updated_at: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          available_capacity?: number | null
          center_type?: string | null
          city?: string | null
          code: string
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          postal_code?: string | null
          state?: string | null
          total_capacity?: number | null
          updated_at?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          available_capacity?: number | null
          center_type?: string | null
          city?: string | null
          code?: string
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          postal_code?: string | null
          state?: string | null
          total_capacity?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fulfillment_centers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fulfillment_centers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery_items: {
        Row: {
          caption: string | null
          created_at: string | null
          description: string | null
          display_config: Json | null
          gallery_id: string
          id: string
          media_item_id: string
          sort_order: number | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          caption?: string | null
          created_at?: string | null
          description?: string | null
          display_config?: Json | null
          gallery_id: string
          id?: string
          media_item_id: string
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string | null
          description?: string | null
          display_config?: Json | null
          gallery_id?: string
          id?: string
          media_item_id?: string
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gallery_items_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "media_galleries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gallery_items_media_item_id_fkey"
            columns: ["media_item_id"]
            isOneToOne: false
            referencedRelation: "media_items"
            referencedColumns: ["id"]
          },
        ]
      }
      gc_employees: {
        Row: {
          created_at: string | null
          department: string
          employee_number: string | null
          hire_date: string | null
          id: string
          is_active: boolean | null
          job_title: string
          manager_id: string | null
          notes: string | null
          permissions: string[] | null
          profile_id: string
          salary_band: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          department?: string
          employee_number?: string | null
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          job_title: string
          manager_id?: string | null
          notes?: string | null
          permissions?: string[] | null
          profile_id: string
          salary_band?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          department?: string
          employee_number?: string | null
          hire_date?: string | null
          id?: string
          is_active?: boolean | null
          job_title?: string
          manager_id?: string | null
          notes?: string | null
          permissions?: string[] | null
          profile_id?: string
          salary_band?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gc_employees_manager_id_fkey"
            columns: ["manager_id"]
            isOneToOne: false
            referencedRelation: "gc_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      gc_messages: {
        Row: {
          attachments: Json | null
          body: string
          created_at: string | null
          edited_at: string | null
          id: string
          is_edited: boolean | null
          is_system: boolean | null
          metadata: Json | null
          read_by: Json | null
          sender_id: string | null
          sender_name: string
          sender_role: string | null
          thread_id: string
        }
        Insert: {
          attachments?: Json | null
          body: string
          created_at?: string | null
          edited_at?: string | null
          id?: string
          is_edited?: boolean | null
          is_system?: boolean | null
          metadata?: Json | null
          read_by?: Json | null
          sender_id?: string | null
          sender_name: string
          sender_role?: string | null
          thread_id: string
        }
        Update: {
          attachments?: Json | null
          body?: string
          created_at?: string | null
          edited_at?: string | null
          id?: string
          is_edited?: boolean | null
          is_system?: boolean | null
          metadata?: Json | null
          read_by?: Json | null
          sender_id?: string | null
          sender_name?: string
          sender_role?: string | null
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gc_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "message_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      gc_notifications: {
        Row: {
          action_url: string | null
          body: string | null
          created_at: string | null
          email_sent: boolean | null
          id: string
          is_dismissed: boolean | null
          is_read: boolean | null
          read_at: string | null
          source_id: string | null
          source_type: string | null
          title: string
          type: string | null
          user_id: string
        }
        Insert: {
          action_url?: string | null
          body?: string | null
          created_at?: string | null
          email_sent?: boolean | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          read_at?: string | null
          source_id?: string | null
          source_type?: string | null
          title: string
          type?: string | null
          user_id: string
        }
        Update: {
          action_url?: string | null
          body?: string | null
          created_at?: string | null
          email_sent?: boolean | null
          id?: string
          is_dismissed?: boolean | null
          is_read?: boolean | null
          read_at?: string | null
          source_id?: string | null
          source_type?: string | null
          title?: string
          type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      generated_insights: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          confidence_score: number | null
          created_at: string | null
          data_source: string | null
          description: string
          id: string
          insight_type: string
          org_id: string
          rule_id: string | null
          status: string | null
          supporting_data: Json | null
          title: string
          updated_at: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          confidence_score?: number | null
          created_at?: string | null
          data_source?: string | null
          description: string
          id?: string
          insight_type: string
          org_id: string
          rule_id?: string | null
          status?: string | null
          supporting_data?: Json | null
          title: string
          updated_at?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          confidence_score?: number | null
          created_at?: string | null
          data_source?: string | null
          description?: string
          id?: string
          insight_type?: string
          org_id?: string
          rule_id?: string | null
          status?: string | null
          supporting_data?: Json | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "generated_insights_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_insights_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "generated_insights_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "insight_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      generated_reports: {
        Row: {
          created_at: string | null
          created_by: string | null
          generation_time: number | null
          html_url: string | null
          id: string
          name: string
          pdf_url: string | null
          period_end: string
          period_start: string
          report_data: Json
          template_id: string
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          generation_time?: number | null
          html_url?: string | null
          id?: string
          name: string
          pdf_url?: string | null
          period_end: string
          period_start: string
          report_data: Json
          template_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          generation_time?: number | null
          html_url?: string | null
          id?: string
          name?: string
          pdf_url?: string | null
          period_end?: string
          period_start?: string
          report_data?: Json
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_reports_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "report_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      glossary_terms: {
        Row: {
          aliases: string[] | null
          category: string | null
          created_at: string | null
          created_by: string | null
          definition: string
          id: string
          is_approved: boolean | null
          is_public: boolean | null
          org_id: string
          pronunciation: string | null
          related_terms: string[] | null
          slug: string
          term: string
          term_type: string | null
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          aliases?: string[] | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          definition: string
          id?: string
          is_approved?: boolean | null
          is_public?: boolean | null
          org_id: string
          pronunciation?: string | null
          related_terms?: string[] | null
          slug: string
          term: string
          term_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          aliases?: string[] | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          definition?: string
          id?: string
          is_approved?: boolean | null
          is_public?: boolean | null
          org_id?: string
          pronunciation?: string | null
          related_terms?: string[] | null
          slug?: string
          term?: string
          term_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "glossary_terms_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "glossary_terms_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      goal_definitions: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          goal_type: string
          id: string
          is_active: boolean | null
          max_value: number | null
          metric_id: string | null
          min_value: number | null
          name: string
          org_id: string
          period_end: string
          period_start: string
          target_value: number | null
          threshold_value: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          goal_type: string
          id?: string
          is_active?: boolean | null
          max_value?: number | null
          metric_id?: string | null
          min_value?: number | null
          name: string
          org_id: string
          period_end: string
          period_start: string
          target_value?: number | null
          threshold_value?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          goal_type?: string
          id?: string
          is_active?: boolean | null
          max_value?: number | null
          metric_id?: string | null
          min_value?: number | null
          name?: string
          org_id?: string
          period_end?: string
          period_start?: string
          target_value?: number | null
          threshold_value?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goal_definitions_metric_id_fkey"
            columns: ["metric_id"]
            isOneToOne: false
            referencedRelation: "metric_definitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "goal_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      goal_tracking: {
        Row: {
          created_at: string | null
          current_value: number
          goal_id: string
          id: string
          progress_percentage: number | null
          status: string | null
          tracked_at: string | null
        }
        Insert: {
          created_at?: string | null
          current_value: number
          goal_id: string
          id?: string
          progress_percentage?: number | null
          status?: string | null
          tracked_at?: string | null
        }
        Update: {
          created_at?: string | null
          current_value?: number
          goal_id?: string
          id?: string
          progress_percentage?: number | null
          status?: string | null
          tracked_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "goal_tracking_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "goal_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      group_memberships: {
        Row: {
          group_id: string
          id: string
          joined_at: string | null
          role: string | null
          status: string | null
          user_id: string
        }
        Insert: {
          group_id: string
          id?: string
          joined_at?: string | null
          role?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string | null
          role?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_memberships_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "user_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string | null
          id: number
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: number
          name: string
        }
        Update: {
          created_at?: string | null
          id?: number
          name?: string
        }
        Relationships: []
      }
      guide_categories: {
        Row: {
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          org_id: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          org_id: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          org_id?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guide_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guide_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      guide_executions: {
        Row: {
          completed_at: string | null
          completed_steps: number[] | null
          created_at: string | null
          current_step: number | null
          execution_data: Json | null
          guide_id: string
          id: string
          notes: string | null
          started_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          completed_steps?: number[] | null
          created_at?: string | null
          current_step?: number | null
          execution_data?: Json | null
          guide_id: string
          id?: string
          notes?: string | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_steps?: number[] | null
          created_at?: string | null
          current_step?: number | null
          execution_data?: Json | null
          guide_id?: string
          id?: string
          notes?: string | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "guide_executions_guide_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "guides"
            referencedColumns: ["id"]
          },
        ]
      }
      guides: {
        Row: {
          average_rating: number | null
          category_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          estimated_time_minutes: number | null
          guide_type: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          org_id: string
          requires_approval: boolean | null
          slug: string
          steps: Json
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
        }
        Insert: {
          average_rating?: number | null
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          estimated_time_minutes?: number | null
          guide_type?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          org_id: string
          requires_approval?: boolean | null
          slug: string
          steps: Json
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Update: {
          average_rating?: number | null
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          estimated_time_minutes?: number | null
          guide_type?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          org_id?: string
          requires_approval?: boolean | null
          slug?: string
          steps?: Json
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "guides_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "guide_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guides_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guides_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      health_check_results: {
        Row: {
          check_id: string
          created_at: string | null
          details: Json | null
          id: string
          message: string | null
          response_time_ms: number | null
          status: string
        }
        Insert: {
          check_id: string
          created_at?: string | null
          details?: Json | null
          id?: string
          message?: string | null
          response_time_ms?: number | null
          status: string
        }
        Update: {
          check_id?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          message?: string | null
          response_time_ms?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_check_results_check_id_fkey"
            columns: ["check_id"]
            isOneToOne: false
            referencedRelation: "health_checks"
            referencedColumns: ["id"]
          },
        ]
      }
      health_checks: {
        Row: {
          check_type: string
          created_at: string | null
          created_by: string | null
          critical_threshold: number | null
          description: string | null
          endpoint: string | null
          frequency_minutes: number
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          timeout_seconds: number | null
          updated_at: string | null
          warning_threshold: number | null
        }
        Insert: {
          check_type: string
          created_at?: string | null
          created_by?: string | null
          critical_threshold?: number | null
          description?: string | null
          endpoint?: string | null
          frequency_minutes?: number
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          timeout_seconds?: number | null
          updated_at?: string | null
          warning_threshold?: number | null
        }
        Update: {
          check_type?: string
          created_at?: string | null
          created_by?: string | null
          critical_threshold?: number | null
          description?: string | null
          endpoint?: string | null
          frequency_minutes?: number
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          timeout_seconds?: number | null
          updated_at?: string | null
          warning_threshold?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "health_checks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_checks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      industries: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          keywords: string[] | null
          naics_code: string | null
          name: string
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          keywords?: string[] | null
          naics_code?: string | null
          name: string
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          keywords?: string[] | null
          naics_code?: string | null
          name?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      insight_rules: {
        Row: {
          conditions: Json
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          rule_type: string
          severity: string | null
          updated_at: string | null
        }
        Insert: {
          conditions: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          rule_type: string
          severity?: string | null
          updated_at?: string | null
        }
        Update: {
          conditions?: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          rule_type?: string
          severity?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "insight_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "insight_rules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      installs: {
        Row: {
          assigned_to: string | null
          company_id: string
          created_at: string | null
          id: string
          name: string
          progress_percent: number | null
          project_id: string
          scheduled_date: string | null
          status: string | null
        }
        Insert: {
          assigned_to?: string | null
          company_id: string
          created_at?: string | null
          id?: string
          name: string
          progress_percent?: number | null
          project_id: string
          scheduled_date?: string | null
          status?: string | null
        }
        Update: {
          assigned_to?: string | null
          company_id?: string
          created_at?: string | null
          id?: string
          name?: string
          progress_percent?: number | null
          project_id?: string
          scheduled_date?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "installs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "installs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          low_stock_threshold: number | null
          name: string
          price: number | null
          quantity: number | null
          sku: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          low_stock_threshold?: number | null
          name: string
          price?: number | null
          quantity?: number | null
          sku?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          low_stock_threshold?: number | null
          name?: string
          price?: number | null
          quantity?: number | null
          sku?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      inventory_items: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          height: number | null
          id: string
          is_active: boolean | null
          item_code: string
          item_name: string
          item_type: string | null
          length: number | null
          org_id: string
          track_expiration: boolean | null
          track_lot_numbers: boolean | null
          track_serial_numbers: boolean | null
          updated_at: string | null
          weight: number | null
          width: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          height?: number | null
          id?: string
          is_active?: boolean | null
          item_code: string
          item_name: string
          item_type?: string | null
          length?: number | null
          org_id: string
          track_expiration?: boolean | null
          track_lot_numbers?: boolean | null
          track_serial_numbers?: boolean | null
          updated_at?: string | null
          weight?: number | null
          width?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          height?: number | null
          id?: string
          is_active?: boolean | null
          item_code?: string
          item_name?: string
          item_type?: string | null
          length?: number | null
          org_id?: string
          track_expiration?: boolean | null
          track_lot_numbers?: boolean | null
          track_serial_numbers?: boolean | null
          updated_at?: string | null
          weight?: number | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_stock: {
        Row: {
          created_at: string | null
          expiration_date: string | null
          id: string
          item_id: string
          last_counted_at: string | null
          last_movement_at: string | null
          location_id: string
          lot_number: string | null
          quantity_available: number | null
          quantity_on_hand: number | null
          quantity_reserved: number | null
          serial_number: string | null
          stock_status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          expiration_date?: string | null
          id?: string
          item_id: string
          last_counted_at?: string | null
          last_movement_at?: string | null
          location_id: string
          lot_number?: string | null
          quantity_available?: number | null
          quantity_on_hand?: number | null
          quantity_reserved?: number | null
          serial_number?: string | null
          stock_status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          expiration_date?: string | null
          id?: string
          item_id?: string
          last_counted_at?: string | null
          last_movement_at?: string | null
          location_id?: string
          lot_number?: string | null
          quantity_available?: number | null
          quantity_on_hand?: number | null
          quantity_reserved?: number | null
          serial_number?: string | null
          stock_status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_stock_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_stock_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "warehouse_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      keyholders: {
        Row: {
          created_at: string | null
          email: string
          id: string
        }
        Insert: {
          created_at?: string | null
          email: string
          id?: string
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
        }
        Relationships: []
      }
      knowledge_article_feedback: {
        Row: {
          article_id: string
          created_at: string | null
          feedback_text: string | null
          feedback_type: string | null
          id: string
          rating: number | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          article_id: string
          created_at?: string | null
          feedback_text?: string | null
          feedback_type?: string | null
          id?: string
          rating?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          article_id?: string
          created_at?: string | null
          feedback_text?: string | null
          feedback_type?: string | null
          id?: string
          rating?: number | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_article_feedback_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_articles: {
        Row: {
          article_type: string | null
          collection_id: string
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          id: string
          related_articles: string[] | null
          slug: string
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          usefulness_score: number | null
          view_count: number | null
        }
        Insert: {
          article_type?: string | null
          collection_id: string
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          related_articles?: string[] | null
          slug: string
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          usefulness_score?: number | null
          view_count?: number | null
        }
        Update: {
          article_type?: string | null
          collection_id?: string
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          related_articles?: string[] | null
          slug?: string
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          usefulness_score?: number | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_articles_collection_id_fkey"
            columns: ["collection_id"]
            isOneToOne: false
            referencedRelation: "knowledge_collections"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_base_articles: {
        Row: {
          article_type: string | null
          content: string
          created_at: string | null
          created_by: string | null
          helpful_count: number | null
          id: string
          org_id: string
          slug: string
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          article_type?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          helpful_count?: number | null
          id?: string
          org_id: string
          slug: string
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          article_type?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          helpful_count?: number | null
          id?: string
          org_id?: string
          slug?: string
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_base_articles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_base_articles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_collections: {
        Row: {
          access_level: string | null
          allowed_roles: string[] | null
          collection_type: string | null
          color: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          name: string
          org_id: string
          updated_at: string | null
        }
        Insert: {
          access_level?: string | null
          allowed_roles?: string[] | null
          collection_type?: string | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          org_id: string
          updated_at?: string | null
        }
        Update: {
          access_level?: string | null
          allowed_roles?: string[] | null
          collection_type?: string | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_collections_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_collections_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_definitions: {
        Row: {
          calculation_formula: string
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          frequency: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          target_value: number | null
          updated_at: string | null
        }
        Insert: {
          calculation_formula: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          target_value?: number | null
          updated_at?: string | null
        }
        Update: {
          calculation_formula?: string
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          target_value?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "kpi_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kpi_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      kpi_values: {
        Row: {
          calculation_metadata: Json | null
          created_at: string | null
          id: string
          kpi_id: string
          period_end: string
          period_start: string
          value: number
        }
        Insert: {
          calculation_metadata?: Json | null
          created_at?: string | null
          id?: string
          kpi_id: string
          period_end: string
          period_start: string
          value: number
        }
        Update: {
          calculation_metadata?: Json | null
          created_at?: string | null
          id?: string
          kpi_id?: string
          period_end?: string
          period_start?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "kpi_values_kpi_id_fkey"
            columns: ["kpi_id"]
            isOneToOne: false
            referencedRelation: "kpi_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      lab_experiments: {
        Row: {
          conclusion: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          end_date: string | null
          experiment_type: string
          hypothesis: string | null
          id: string
          name: string
          org_id: string
          results: Json | null
          start_date: string | null
          status: string | null
          success_criteria: string | null
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          conclusion?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          experiment_type: string
          hypothesis?: string | null
          id?: string
          name: string
          org_id: string
          results?: Json | null
          start_date?: string | null
          status?: string | null
          success_criteria?: string | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          conclusion?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          experiment_type?: string
          hypothesis?: string | null
          id?: string
          name?: string
          org_id?: string
          results?: Json | null
          start_date?: string | null
          status?: string | null
          success_criteria?: string | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lab_experiments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lab_experiments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      languages: {
        Row: {
          code: string
          created_at: string | null
          flag_emoji: string | null
          id: string
          is_active: boolean | null
          is_rtl: boolean | null
          name: string
          native_name: string | null
          updated_at: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          flag_emoji?: string | null
          id?: string
          is_active?: boolean | null
          is_rtl?: boolean | null
          name: string
          native_name?: string | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          flag_emoji?: string | null
          id?: string
          is_active?: boolean | null
          is_rtl?: boolean | null
          name?: string
          native_name?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      layout_components: {
        Row: {
          component_name: string
          component_type: string
          created_at: string | null
          id: string
          is_editable: boolean | null
          is_required: boolean | null
          layout_id: string
          position: Json | null
          props: Json | null
          sort_order: number | null
          styles: Json | null
          updated_at: string | null
        }
        Insert: {
          component_name: string
          component_type: string
          created_at?: string | null
          id?: string
          is_editable?: boolean | null
          is_required?: boolean | null
          layout_id: string
          position?: Json | null
          props?: Json | null
          sort_order?: number | null
          styles?: Json | null
          updated_at?: string | null
        }
        Update: {
          component_name?: string
          component_type?: string
          created_at?: string | null
          id?: string
          is_editable?: boolean | null
          is_required?: boolean | null
          layout_id?: string
          position?: Json | null
          props?: Json | null
          sort_order?: number | null
          styles?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "layout_components_layout_id_fkey"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "layouts"
            referencedColumns: ["id"]
          },
        ]
      }
      layouts: {
        Row: {
          breakpoints: Json | null
          component_config: Json | null
          content_areas: Json | null
          created_at: string | null
          created_by: string | null
          css_classes: string[] | null
          custom_css: string | null
          description: string | null
          desktop_config: Json | null
          footer_config: Json | null
          grid_config: Json | null
          header_config: Json | null
          id: string
          is_default: boolean | null
          mobile_config: Json | null
          name: string
          sidebar_config: Json | null
          site_id: string
          slug: string
          status: string | null
          tablet_config: Json | null
          template_type: string | null
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
        }
        Insert: {
          breakpoints?: Json | null
          component_config?: Json | null
          content_areas?: Json | null
          created_at?: string | null
          created_by?: string | null
          css_classes?: string[] | null
          custom_css?: string | null
          description?: string | null
          desktop_config?: Json | null
          footer_config?: Json | null
          grid_config?: Json | null
          header_config?: Json | null
          id?: string
          is_default?: boolean | null
          mobile_config?: Json | null
          name: string
          sidebar_config?: Json | null
          site_id: string
          slug: string
          status?: string | null
          tablet_config?: Json | null
          template_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Update: {
          breakpoints?: Json | null
          component_config?: Json | null
          content_areas?: Json | null
          created_at?: string | null
          created_by?: string | null
          css_classes?: string[] | null
          custom_css?: string | null
          description?: string | null
          desktop_config?: Json | null
          footer_config?: Json | null
          grid_config?: Json | null
          header_config?: Json | null
          id?: string
          is_default?: boolean | null
          mobile_config?: Json | null
          name?: string
          sidebar_config?: Json | null
          site_id?: string
          slug?: string
          status?: string | null
          tablet_config?: Json | null
          template_type?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "layouts_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      link_health: {
        Row: {
          check_frequency: string | null
          checked_at: string | null
          created_at: string | null
          error_message: string | null
          http_status: number | null
          id: string
          link_id: string
          next_check_at: string | null
          response_time: number | null
          status: string
        }
        Insert: {
          check_frequency?: string | null
          checked_at?: string | null
          created_at?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          link_id: string
          next_check_at?: string | null
          response_time?: number | null
          status: string
        }
        Update: {
          check_frequency?: string | null
          checked_at?: string | null
          created_at?: string | null
          error_message?: string | null
          http_status?: number | null
          id?: string
          link_id?: string
          next_check_at?: string | null
          response_time?: number | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "link_health_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "content_links"
            referencedColumns: ["id"]
          },
        ]
      }
      locales: {
        Row: {
          code: string
          country_code: string | null
          created_at: string | null
          date_format: string | null
          id: string
          is_active: boolean | null
          language_code: string
          name: string
          number_format: string | null
          time_format: string | null
          updated_at: string | null
        }
        Insert: {
          code: string
          country_code?: string | null
          created_at?: string | null
          date_format?: string | null
          id?: string
          is_active?: boolean | null
          language_code: string
          name: string
          number_format?: string | null
          time_format?: string | null
          updated_at?: string | null
        }
        Update: {
          code?: string
          country_code?: string | null
          created_at?: string | null
          date_format?: string | null
          id?: string
          is_active?: boolean | null
          language_code?: string
          name?: string
          number_format?: string | null
          time_format?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      marketing_assets: {
        Row: {
          created_at: string | null
          description: string | null
          download_count: number | null
          file_size: number | null
          file_url: string
          id: string
          is_active: boolean | null
          min_tier: Database["public"]["Enums"]["dealer_tier"] | null
          organization_id: string
          product_line: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          type: Database["public"]["Enums"]["asset_type"]
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          file_size?: number | null
          file_url: string
          id?: string
          is_active?: boolean | null
          min_tier?: Database["public"]["Enums"]["dealer_tier"] | null
          organization_id: string
          product_line?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          type: Database["public"]["Enums"]["asset_type"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          download_count?: number | null
          file_size?: number | null
          file_url?: string
          id?: string
          is_active?: boolean | null
          min_tier?: Database["public"]["Enums"]["dealer_tier"] | null
          organization_id?: string
          product_line?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          type?: Database["public"]["Enums"]["asset_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_assets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_assets_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      media_galleries: {
        Row: {
          allow_downloads: boolean | null
          cover_image_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          display_config: Json | null
          gallery_type: string | null
          id: string
          is_public: boolean | null
          item_count: number | null
          name: string
          org_id: string
          slug: string
          updated_at: string | null
        }
        Insert: {
          allow_downloads?: boolean | null
          cover_image_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          gallery_type?: string | null
          id?: string
          is_public?: boolean | null
          item_count?: number | null
          name: string
          org_id: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          allow_downloads?: boolean | null
          cover_image_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          display_config?: Json | null
          gallery_type?: string | null
          id?: string
          is_public?: boolean | null
          item_count?: number | null
          name?: string
          org_id?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_galleries_cover_image_id_fkey"
            columns: ["cover_image_id"]
            isOneToOne: false
            referencedRelation: "media_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_galleries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_galleries_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      media_items: {
        Row: {
          alt_text: string | null
          bitrate: number | null
          caption: string | null
          category: string | null
          color_palette: string[] | null
          created_at: string | null
          created_by: string | null
          description: string | null
          dominant_color: string | null
          duration: number | null
          exif_data: Json | null
          file_extension: string | null
          file_path: string
          file_size: number | null
          file_url: string | null
          filename: string
          fps: number | null
          height: number | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          last_used_at: string | null
          media_type: string
          mime_type: string | null
          org_id: string
          original_filename: string | null
          preview_url: string | null
          processing_error: string | null
          processing_status: string | null
          tags: string[] | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
          variants: Json | null
          width: number | null
        }
        Insert: {
          alt_text?: string | null
          bitrate?: number | null
          caption?: string | null
          category?: string | null
          color_palette?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          dominant_color?: string | null
          duration?: number | null
          exif_data?: Json | null
          file_extension?: string | null
          file_path: string
          file_size?: number | null
          file_url?: string | null
          filename: string
          fps?: number | null
          height?: number | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_used_at?: string | null
          media_type: string
          mime_type?: string | null
          org_id: string
          original_filename?: string | null
          preview_url?: string | null
          processing_error?: string | null
          processing_status?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variants?: Json | null
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          bitrate?: number | null
          caption?: string | null
          category?: string | null
          color_palette?: string[] | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          dominant_color?: string | null
          duration?: number | null
          exif_data?: Json | null
          file_extension?: string | null
          file_path?: string
          file_size?: number | null
          file_url?: string | null
          filename?: string
          fps?: number | null
          height?: number | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_used_at?: string | null
          media_type?: string
          mime_type?: string | null
          org_id?: string
          original_filename?: string | null
          preview_url?: string | null
          processing_error?: string | null
          processing_status?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variants?: Json | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "media_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      media_streams: {
        Row: {
          bitrate: number | null
          cdn_url: string | null
          codec: string | null
          created_at: string | null
          duration: number | null
          file_size: number | null
          id: string
          media_item_id: string
          processing_progress: number | null
          quality: string
          status: string | null
          stream_type: string
          stream_url: string
          updated_at: string | null
        }
        Insert: {
          bitrate?: number | null
          cdn_url?: string | null
          codec?: string | null
          created_at?: string | null
          duration?: number | null
          file_size?: number | null
          id?: string
          media_item_id: string
          processing_progress?: number | null
          quality: string
          status?: string | null
          stream_type: string
          stream_url: string
          updated_at?: string | null
        }
        Update: {
          bitrate?: number | null
          cdn_url?: string | null
          codec?: string | null
          created_at?: string | null
          duration?: number | null
          file_size?: number | null
          id?: string
          media_item_id?: string
          processing_progress?: number | null
          quality?: string
          status?: string | null
          stream_type?: string
          stream_url?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_streams_media_item_id_fkey"
            columns: ["media_item_id"]
            isOneToOne: false
            referencedRelation: "media_items"
            referencedColumns: ["id"]
          },
        ]
      }
      message_threads: {
        Row: {
          booking_id: string | null
          channel: Database["public"]["Enums"]["message_channel"] | null
          created_at: string | null
          created_by: string | null
          dealer_id: string | null
          id: string
          is_archived: boolean | null
          is_pinned: boolean | null
          last_message_at: string | null
          message_count: number | null
          order_id: string | null
          participants: Json | null
          priority: Database["public"]["Enums"]["message_priority"] | null
          project_id: string | null
          property_id: string | null
          subject: string
          unread_count: number | null
          updated_at: string | null
        }
        Insert: {
          booking_id?: string | null
          channel?: Database["public"]["Enums"]["message_channel"] | null
          created_at?: string | null
          created_by?: string | null
          dealer_id?: string | null
          id?: string
          is_archived?: boolean | null
          is_pinned?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          order_id?: string | null
          participants?: Json | null
          priority?: Database["public"]["Enums"]["message_priority"] | null
          project_id?: string | null
          property_id?: string | null
          subject: string
          unread_count?: number | null
          updated_at?: string | null
        }
        Update: {
          booking_id?: string | null
          channel?: Database["public"]["Enums"]["message_channel"] | null
          created_at?: string | null
          created_by?: string | null
          dealer_id?: string | null
          id?: string
          is_archived?: boolean | null
          is_pinned?: boolean | null
          last_message_at?: string | null
          message_count?: number | null
          order_id?: string | null
          participants?: Json | null
          priority?: Database["public"]["Enums"]["message_priority"] | null
          project_id?: string | null
          property_id?: string | null
          subject?: string
          unread_count?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          channel_id: number | null
          content: string | null
          created_at: string | null
          id: number
          message_type: string | null
          sender_id: string | null
        }
        Insert: {
          channel_id?: number | null
          content?: string | null
          created_at?: string | null
          id?: number
          message_type?: string | null
          sender_id?: string | null
        }
        Update: {
          channel_id?: number | null
          content?: string | null
          created_at?: string | null
          id?: number
          message_type?: string | null
          sender_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      metric_aggregations: {
        Row: {
          aggregation_type: string
          created_at: string | null
          dimensions: Json | null
          id: string
          metric_id: string
          period_end: string
          period_start: string
          sample_count: number | null
          time_window: string
          value: number
        }
        Insert: {
          aggregation_type: string
          created_at?: string | null
          dimensions?: Json | null
          id?: string
          metric_id: string
          period_end: string
          period_start: string
          sample_count?: number | null
          time_window: string
          value: number
        }
        Update: {
          aggregation_type?: string
          created_at?: string | null
          dimensions?: Json | null
          id?: string
          metric_id?: string
          period_end?: string
          period_start?: string
          sample_count?: number | null
          time_window?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "metric_aggregations_metric_id_fkey"
            columns: ["metric_id"]
            isOneToOne: false
            referencedRelation: "metric_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      metric_data_points: {
        Row: {
          created_at: string | null
          dimensions: Json | null
          id: string
          metric_id: string
          source: string | null
          timestamp: string
          user_id: string | null
          value: number
        }
        Insert: {
          created_at?: string | null
          dimensions?: Json | null
          id?: string
          metric_id: string
          source?: string | null
          timestamp: string
          user_id?: string | null
          value: number
        }
        Update: {
          created_at?: string | null
          dimensions?: Json | null
          id?: string
          metric_id?: string
          source?: string | null
          timestamp?: string
          user_id?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "metric_data_points_metric_id_fkey"
            columns: ["metric_id"]
            isOneToOne: false
            referencedRelation: "metric_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      metric_definitions: {
        Row: {
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          key: string
          metric_type: string
          name: string
          org_id: string
          retention_days: number | null
          tags: string[] | null
          unit: string | null
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          key: string
          metric_type: string
          name: string
          org_id: string
          retention_days?: number | null
          tags?: string[] | null
          unit?: string | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          key?: string
          metric_type?: string
          name?: string
          org_id?: string
          retention_days?: number | null
          tags?: string[] | null
          unit?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "metric_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "metric_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      metric_snapshots: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          file_size: number | null
          id: string
          metric_count: number | null
          name: string
          org_id: string
          snapshot_data: Json
          snapshot_type: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          id?: string
          metric_count?: number | null
          name: string
          org_id: string
          snapshot_data: Json
          snapshot_type?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          id?: string
          metric_count?: number | null
          name?: string
          org_id?: string
          snapshot_data?: Json
          snapshot_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "metric_snapshots_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "metric_snapshots_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_activity_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_name: string | null
          actor_role: string | null
          created_at: string | null
          details: Json | null
          entity_id: string | null
          entity_name: string | null
          entity_type: string
          id: string
          ip_address: string | null
          project_id: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          project_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          project_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_activity_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_alerts: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string | null
          data: Json | null
          id: string
          message: string | null
          project_id: string
          resolved: boolean | null
          resolved_at: string | null
          severity: string
          title: string
        }
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string | null
          project_id: string
          resolved?: boolean | null
          resolved_at?: string | null
          severity?: string
          title: string
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string | null
          project_id?: string
          resolved?: boolean | null
          resolved_at?: string | null
          severity?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "mf_alerts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_buildings: {
        Row: {
          building_code: string
          created_at: string | null
          dealer_id: string | null
          floors: number | null
          id: string
          install_order: number | null
          name: string | null
          project_id: string
          status: string | null
          unit_count: number | null
        }
        Insert: {
          building_code: string
          created_at?: string | null
          dealer_id?: string | null
          floors?: number | null
          id?: string
          install_order?: number | null
          name?: string | null
          project_id: string
          status?: string | null
          unit_count?: number | null
        }
        Update: {
          building_code?: string
          created_at?: string | null
          dealer_id?: string | null
          floors?: number | null
          id?: string
          install_order?: number | null
          name?: string | null
          project_id?: string
          status?: string | null
          unit_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_buildings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_change_orders: {
        Row: {
          affected_buildings: string[] | null
          affected_unit_types: string[] | null
          approved_at: string | null
          approved_by: string | null
          change_type: string
          co_number: string
          cost_impact: number | null
          created_at: string | null
          description: string | null
          id: string
          implemented_at: string | null
          margin_impact_pct: number | null
          new_value: Json | null
          notes: string | null
          original_value: Json | null
          project_id: string
          requested_by: string | null
          reviewed_by: string | null
          schedule_impact_days: number | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          affected_buildings?: string[] | null
          affected_unit_types?: string[] | null
          approved_at?: string | null
          approved_by?: string | null
          change_type: string
          co_number: string
          cost_impact?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          implemented_at?: string | null
          margin_impact_pct?: number | null
          new_value?: Json | null
          notes?: string | null
          original_value?: Json | null
          project_id: string
          requested_by?: string | null
          reviewed_by?: string | null
          schedule_impact_days?: number | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          affected_buildings?: string[] | null
          affected_unit_types?: string[] | null
          approved_at?: string | null
          approved_by?: string | null
          change_type?: string
          co_number?: string
          cost_impact?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          implemented_at?: string | null
          margin_impact_pct?: number | null
          new_value?: Json | null
          notes?: string | null
          original_value?: Json | null
          project_id?: string
          requested_by?: string | null
          reviewed_by?: string | null
          schedule_impact_days?: number | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_change_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_closeout: {
        Row: {
          as_built_data: Json | null
          closed_at: string | null
          closed_by: string | null
          created_at: string | null
          final_cost: number | null
          final_margin_pct: number | null
          final_revenue: number | null
          final_unit_count: number | null
          id: string
          notes: string | null
          pricing_locked: boolean | null
          project_id: string
          vendor_lot_numbers: Json | null
          warranty_end: string | null
          warranty_start: string | null
        }
        Insert: {
          as_built_data?: Json | null
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string | null
          final_cost?: number | null
          final_margin_pct?: number | null
          final_revenue?: number | null
          final_unit_count?: number | null
          id?: string
          notes?: string | null
          pricing_locked?: boolean | null
          project_id: string
          vendor_lot_numbers?: Json | null
          warranty_end?: string | null
          warranty_start?: string | null
        }
        Update: {
          as_built_data?: Json | null
          closed_at?: string | null
          closed_by?: string | null
          created_at?: string | null
          final_cost?: number | null
          final_margin_pct?: number | null
          final_revenue?: number | null
          final_unit_count?: number | null
          id?: string
          notes?: string | null
          pricing_locked?: boolean | null
          project_id?: string
          vendor_lot_numbers?: Json | null
          warranty_end?: string | null
          warranty_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_closeout_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_contacts: {
        Row: {
          company: string | null
          created_at: string | null
          email: string | null
          id: string
          is_primary: boolean | null
          name: string
          phone: string | null
          project_id: string
          role: string | null
          title: string | null
        }
        Insert: {
          company?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name: string
          phone?: string | null
          project_id: string
          role?: string | null
          title?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          email?: string | null
          id?: string
          is_primary?: boolean | null
          name?: string
          phone?: string | null
          project_id?: string
          role?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_contacts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_cost_tracking: {
        Row: {
          amount: number
          building_id: string | null
          cost_type: string
          created_at: string | null
          description: string | null
          id: string
          po_id: string | null
          project_id: string
          wave_id: string | null
        }
        Insert: {
          amount: number
          building_id?: string | null
          cost_type: string
          created_at?: string | null
          description?: string | null
          id?: string
          po_id?: string | null
          project_id: string
          wave_id?: string | null
        }
        Update: {
          amount?: number
          building_id?: string | null
          cost_type?: string
          created_at?: string | null
          description?: string | null
          id?: string
          po_id?: string | null
          project_id?: string
          wave_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_cost_tracking_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_cost_tracking_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "mf_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_cost_tracking_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_cost_tracking_wave_id_fkey"
            columns: ["wave_id"]
            isOneToOne: false
            referencedRelation: "mf_waves"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_documents: {
        Row: {
          building_id: string | null
          created_at: string | null
          doc_type: string
          file_size_bytes: number | null
          file_url: string
          id: string
          mime_type: string | null
          name: string
          notes: string | null
          project_id: string
          uploaded_by: string | null
          version: number | null
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          doc_type: string
          file_size_bytes?: number | null
          file_url: string
          id?: string
          mime_type?: string | null
          name: string
          notes?: string | null
          project_id: string
          uploaded_by?: string | null
          version?: number | null
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          doc_type?: string
          file_size_bytes?: number | null
          file_url?: string
          id?: string
          mime_type?: string | null
          name?: string
          notes?: string | null
          project_id?: string
          uploaded_by?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_documents_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_install_logs: {
        Row: {
          building_id: string | null
          created_at: string | null
          dealer_id: string | null
          delay_flag: boolean | null
          delay_reason: string | null
          end_time: string | null
          id: string
          installer_crew: string | null
          installer_name: string | null
          labor_cost: number | null
          labor_hours: number | null
          notes: string | null
          photos: string[] | null
          project_id: string
          punch_items: Json | null
          punch_resolved: boolean | null
          start_time: string | null
          status: string
          unit_id: string
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delay_flag?: boolean | null
          delay_reason?: string | null
          end_time?: string | null
          id?: string
          installer_crew?: string | null
          installer_name?: string | null
          labor_cost?: number | null
          labor_hours?: number | null
          notes?: string | null
          photos?: string[] | null
          project_id: string
          punch_items?: Json | null
          punch_resolved?: boolean | null
          start_time?: string | null
          status: string
          unit_id: string
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delay_flag?: boolean | null
          delay_reason?: string | null
          end_time?: string | null
          id?: string
          installer_crew?: string | null
          installer_name?: string | null
          labor_cost?: number | null
          labor_hours?: number | null
          notes?: string | null
          photos?: string[] | null
          project_id?: string
          punch_items?: Json | null
          punch_resolved?: boolean | null
          start_time?: string | null
          status?: string
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mf_install_logs_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_install_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_install_logs_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "mf_units"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_kit_items: {
        Row: {
          category: string | null
          created_at: string | null
          extended_price: number | null
          id: string
          install_sequence: number | null
          kit_template_id: string
          location: string | null
          notes: string | null
          product_id: string | null
          product_name: string
          quantity: number
          sku: string
          unit_price: number
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          extended_price?: number | null
          id?: string
          install_sequence?: number | null
          kit_template_id: string
          location?: string | null
          notes?: string | null
          product_id?: string | null
          product_name: string
          quantity?: number
          sku: string
          unit_price?: number
        }
        Update: {
          category?: string | null
          created_at?: string | null
          extended_price?: number | null
          id?: string
          install_sequence?: number | null
          kit_template_id?: string
          location?: string | null
          notes?: string | null
          product_id?: string | null
          product_name?: string
          quantity?: number
          sku?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "mf_kit_items_kit_template_id_fkey"
            columns: ["kit_template_id"]
            isOneToOne: false
            referencedRelation: "mf_kit_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_kit_templates: {
        Row: {
          assembly_type: string | null
          created_at: string | null
          crown_lf: number | null
          door_style: string | null
          filler_count: number | null
          finish: string | null
          id: string
          is_locked: boolean | null
          name: string
          panel_count: number | null
          project_id: string
          toe_kick_lf: number | null
          total_cabinets: number | null
          total_doors: number | null
          total_hardware: number | null
          total_hinges: number | null
          unit_type_id: string
          updated_at: string | null
          version: number | null
        }
        Insert: {
          assembly_type?: string | null
          created_at?: string | null
          crown_lf?: number | null
          door_style?: string | null
          filler_count?: number | null
          finish?: string | null
          id?: string
          is_locked?: boolean | null
          name: string
          panel_count?: number | null
          project_id: string
          toe_kick_lf?: number | null
          total_cabinets?: number | null
          total_doors?: number | null
          total_hardware?: number | null
          total_hinges?: number | null
          unit_type_id: string
          updated_at?: string | null
          version?: number | null
        }
        Update: {
          assembly_type?: string | null
          created_at?: string | null
          crown_lf?: number | null
          door_style?: string | null
          filler_count?: number | null
          finish?: string | null
          id?: string
          is_locked?: boolean | null
          name?: string
          panel_count?: number | null
          project_id?: string
          toe_kick_lf?: number | null
          total_cabinets?: number | null
          total_doors?: number | null
          total_hardware?: number | null
          total_hinges?: number | null
          unit_type_id?: string
          updated_at?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_kit_templates_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_kit_templates_unit_type_id_fkey"
            columns: ["unit_type_id"]
            isOneToOne: false
            referencedRelation: "mf_unit_types"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_kits: {
        Row: {
          building_id: string | null
          created_at: string | null
          damage_notes: string | null
          dealer_id: string | null
          delivered_at: string | null
          id: string
          installed_at: string | null
          kit_number: string
          kit_template_id: string | null
          pallet_id: string | null
          pallet_uuid: string | null
          project_id: string
          qr_code: string | null
          shipped_at: string | null
          shortage_items: Json | null
          status: string | null
          unit_id: string | null
          updated_at: string | null
          wave_id: string | null
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          damage_notes?: string | null
          dealer_id?: string | null
          delivered_at?: string | null
          id?: string
          installed_at?: string | null
          kit_number: string
          kit_template_id?: string | null
          pallet_id?: string | null
          pallet_uuid?: string | null
          project_id: string
          qr_code?: string | null
          shipped_at?: string | null
          shortage_items?: Json | null
          status?: string | null
          unit_id?: string | null
          updated_at?: string | null
          wave_id?: string | null
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          damage_notes?: string | null
          dealer_id?: string | null
          delivered_at?: string | null
          id?: string
          installed_at?: string | null
          kit_number?: string
          kit_template_id?: string | null
          pallet_id?: string | null
          pallet_uuid?: string | null
          project_id?: string
          qr_code?: string | null
          shipped_at?: string | null
          shortage_items?: Json | null
          status?: string | null
          unit_id?: string | null
          updated_at?: string | null
          wave_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_kits_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_kits_kit_template_id_fkey"
            columns: ["kit_template_id"]
            isOneToOne: false
            referencedRelation: "mf_kit_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_kits_pallet_uuid_fkey"
            columns: ["pallet_uuid"]
            isOneToOne: false
            referencedRelation: "mf_pallets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_kits_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_kits_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "mf_units"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_pallets: {
        Row: {
          building_id: string | null
          condition: string | null
          created_at: string | null
          damage_notes: string | null
          height_in: number | null
          id: string
          kit_ids: string[] | null
          length_in: number | null
          pallet_number: string
          project_id: string
          qr_code: string | null
          received_at: string | null
          shipment_id: string | null
          staging_zone: string | null
          status: string | null
          total_items: number | null
          weight_lbs: number | null
          width_in: number | null
        }
        Insert: {
          building_id?: string | null
          condition?: string | null
          created_at?: string | null
          damage_notes?: string | null
          height_in?: number | null
          id?: string
          kit_ids?: string[] | null
          length_in?: number | null
          pallet_number: string
          project_id: string
          qr_code?: string | null
          received_at?: string | null
          shipment_id?: string | null
          staging_zone?: string | null
          status?: string | null
          total_items?: number | null
          weight_lbs?: number | null
          width_in?: number | null
        }
        Update: {
          building_id?: string | null
          condition?: string | null
          created_at?: string | null
          damage_notes?: string | null
          height_in?: number | null
          id?: string
          kit_ids?: string[] | null
          length_in?: number | null
          pallet_number?: string
          project_id?: string
          qr_code?: string | null
          received_at?: string | null
          shipment_id?: string | null
          staging_zone?: string | null
          status?: string | null
          total_items?: number | null
          weight_lbs?: number | null
          width_in?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_pallets_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_pallets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_pallets_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "mf_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_po_items: {
        Row: {
          created_at: string | null
          extended_price: number | null
          id: string
          notes: string | null
          po_id: string
          product_name: string
          quantity: number
          quantity_damaged: number | null
          quantity_received: number | null
          sku: string
          unit_price: number
        }
        Insert: {
          created_at?: string | null
          extended_price?: number | null
          id?: string
          notes?: string | null
          po_id: string
          product_name: string
          quantity: number
          quantity_damaged?: number | null
          quantity_received?: number | null
          sku: string
          unit_price: number
        }
        Update: {
          created_at?: string | null
          extended_price?: number | null
          id?: string
          notes?: string | null
          po_id?: string
          product_name?: string
          quantity?: number
          quantity_damaged?: number | null
          quantity_received?: number | null
          sku?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "mf_po_items_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "mf_purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_project_financials: {
        Row: {
          assembly_cost: number | null
          damage_cost: number | null
          freight_cost: number | null
          gross_margin: number | null
          id: string
          install_cost: number | null
          last_calculated: string | null
          margin_pct: number | null
          material_cost: number | null
          project_id: string
          reorder_cost: number | null
          total_cost: number | null
          total_revenue: number | null
        }
        Insert: {
          assembly_cost?: number | null
          damage_cost?: number | null
          freight_cost?: number | null
          gross_margin?: number | null
          id?: string
          install_cost?: number | null
          last_calculated?: string | null
          margin_pct?: number | null
          material_cost?: number | null
          project_id: string
          reorder_cost?: number | null
          total_cost?: number | null
          total_revenue?: number | null
        }
        Update: {
          assembly_cost?: number | null
          damage_cost?: number | null
          freight_cost?: number | null
          gross_margin?: number | null
          id?: string
          install_cost?: number | null
          last_calculated?: string | null
          margin_pct?: number | null
          material_cost?: number | null
          project_id?: string
          reorder_cost?: number | null
          total_cost?: number | null
          total_revenue?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_project_financials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_projects: {
        Row: {
          address_city: string | null
          address_state: string | null
          address_street: string | null
          address_zip: string | null
          cabinet_guru_active: boolean | null
          created_at: string | null
          created_by: string | null
          dealer_id: string
          developer_gc: string | null
          door_style: string | null
          est_completion: string | null
          finish: string | null
          flooring_levels: string | null
          freight_type: string | null
          has_ada_units: boolean | null
          id: string
          margin_threshold: number | null
          project_name: string
          property_name: string
          start_date: string | null
          status: string | null
          tax_exempt: boolean | null
          tax_exempt_cert: string | null
          total_buildings: number
          total_units: number
          updated_at: string | null
        }
        Insert: {
          address_city?: string | null
          address_state?: string | null
          address_street?: string | null
          address_zip?: string | null
          cabinet_guru_active?: boolean | null
          created_at?: string | null
          created_by?: string | null
          dealer_id: string
          developer_gc?: string | null
          door_style?: string | null
          est_completion?: string | null
          finish?: string | null
          flooring_levels?: string | null
          freight_type?: string | null
          has_ada_units?: boolean | null
          id?: string
          margin_threshold?: number | null
          project_name: string
          property_name: string
          start_date?: string | null
          status?: string | null
          tax_exempt?: boolean | null
          tax_exempt_cert?: string | null
          total_buildings?: number
          total_units?: number
          updated_at?: string | null
        }
        Update: {
          address_city?: string | null
          address_state?: string | null
          address_street?: string | null
          address_zip?: string | null
          cabinet_guru_active?: boolean | null
          created_at?: string | null
          created_by?: string | null
          dealer_id?: string
          developer_gc?: string | null
          door_style?: string | null
          est_completion?: string | null
          finish?: string | null
          flooring_levels?: string | null
          freight_type?: string | null
          has_ada_units?: boolean | null
          id?: string
          margin_threshold?: number | null
          project_name?: string
          property_name?: string
          start_date?: string | null
          status?: string | null
          tax_exempt?: boolean | null
          tax_exempt_cert?: string | null
          total_buildings?: number
          total_units?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      mf_purchase_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          building_id: string | null
          created_at: string | null
          dealer_id: string | null
          freight_cost: number | null
          id: string
          notes: string | null
          po_number: string
          po_type: string
          project_id: string
          status: string | null
          subtotal: number | null
          tax: number | null
          total: number | null
          updated_at: string | null
          vendor_contact: string | null
          vendor_id: string | null
          vendor_name: string | null
          wave_id: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          freight_cost?: number | null
          id?: string
          notes?: string | null
          po_number: string
          po_type: string
          project_id: string
          status?: string | null
          subtotal?: number | null
          tax?: number | null
          total?: number | null
          updated_at?: string | null
          vendor_contact?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
          wave_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          freight_cost?: number | null
          id?: string
          notes?: string | null
          po_number?: string
          po_type?: string
          project_id?: string
          status?: string | null
          subtotal?: number | null
          tax?: number | null
          total?: number | null
          updated_at?: string | null
          vendor_contact?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
          wave_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_purchase_orders_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_purchase_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_purchase_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "mf_vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_purchase_orders_wave_id_fkey"
            columns: ["wave_id"]
            isOneToOne: false
            referencedRelation: "mf_waves"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_reorders: {
        Row: {
          building_id: string | null
          created_at: string | null
          dealer_id: string | null
          id: string
          items: Json
          po_id: string | null
          project_id: string
          reason: string | null
          reorder_type: string
          requested_by: string | null
          status: string | null
          total_cost: number | null
          unit_id: string | null
          unit_type_id: string | null
          updated_at: string | null
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          id?: string
          items?: Json
          po_id?: string | null
          project_id: string
          reason?: string | null
          reorder_type: string
          requested_by?: string | null
          status?: string | null
          total_cost?: number | null
          unit_id?: string | null
          unit_type_id?: string | null
          updated_at?: string | null
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          id?: string
          items?: Json
          po_id?: string | null
          project_id?: string
          reason?: string | null
          reorder_type?: string
          requested_by?: string | null
          status?: string | null
          total_cost?: number | null
          unit_id?: string | null
          unit_type_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_reorders_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_reorders_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "mf_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_reorders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_reorders_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "mf_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_reorders_unit_type_id_fkey"
            columns: ["unit_type_id"]
            isOneToOne: false
            referencedRelation: "mf_unit_types"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_schedule: {
        Row: {
          created_at: string | null
          crew_count: number | null
          freight_time_days: number | null
          id: string
          install_start: string
          lead_time_weeks: number | null
          project_id: string
          total_weeks: number | null
          units_per_week: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          crew_count?: number | null
          freight_time_days?: number | null
          id?: string
          install_start: string
          lead_time_weeks?: number | null
          project_id: string
          total_weeks?: number | null
          units_per_week?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          crew_count?: number | null
          freight_time_days?: number | null
          id?: string
          install_start?: string
          lead_time_weeks?: number | null
          project_id?: string
          total_weeks?: number | null
          units_per_week?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_schedule_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_shipments: {
        Row: {
          actual_delivery: string | null
          bol_number: string | null
          building_id: string | null
          carrier: string | null
          container_number: string | null
          created_at: string | null
          dealer_id: string | null
          delivery_photos: string[] | null
          eta_date: string | null
          freight_type: string | null
          id: string
          notes: string | null
          pallet_count: number | null
          po_id: string | null
          project_id: string
          received_at: string | null
          receiver_name: string | null
          ship_date: string | null
          shipment_number: string | null
          status: string | null
          total_weight_lbs: number | null
          tracking_number: string | null
          updated_at: string | null
          wave_id: string | null
        }
        Insert: {
          actual_delivery?: string | null
          bol_number?: string | null
          building_id?: string | null
          carrier?: string | null
          container_number?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delivery_photos?: string[] | null
          eta_date?: string | null
          freight_type?: string | null
          id?: string
          notes?: string | null
          pallet_count?: number | null
          po_id?: string | null
          project_id: string
          received_at?: string | null
          receiver_name?: string | null
          ship_date?: string | null
          shipment_number?: string | null
          status?: string | null
          total_weight_lbs?: number | null
          tracking_number?: string | null
          updated_at?: string | null
          wave_id?: string | null
        }
        Update: {
          actual_delivery?: string | null
          bol_number?: string | null
          building_id?: string | null
          carrier?: string | null
          container_number?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delivery_photos?: string[] | null
          eta_date?: string | null
          freight_type?: string | null
          id?: string
          notes?: string | null
          pallet_count?: number | null
          po_id?: string | null
          project_id?: string
          received_at?: string | null
          receiver_name?: string | null
          ship_date?: string | null
          shipment_number?: string | null
          status?: string | null
          total_weight_lbs?: number | null
          tracking_number?: string | null
          updated_at?: string | null
          wave_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_shipments_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shipments_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "mf_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shipments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shipments_wave_id_fkey"
            columns: ["wave_id"]
            isOneToOne: false
            referencedRelation: "mf_waves"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_shortages: {
        Row: {
          building_id: string | null
          created_at: string | null
          id: string
          kit_id: string | null
          product_name: string | null
          project_id: string
          quantity_short: number
          reason: string | null
          reorder_po_id: string | null
          resolved_at: string | null
          sku: string
          status: string | null
          unit_id: string | null
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          id?: string
          kit_id?: string | null
          product_name?: string | null
          project_id: string
          quantity_short?: number
          reason?: string | null
          reorder_po_id?: string | null
          resolved_at?: string | null
          sku: string
          status?: string | null
          unit_id?: string | null
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          id?: string
          kit_id?: string | null
          product_name?: string | null
          project_id?: string
          quantity_short?: number
          reason?: string | null
          reorder_po_id?: string | null
          resolved_at?: string | null
          sku?: string
          status?: string | null
          unit_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_shortages_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shortages_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "mf_kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shortages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shortages_reorder_po_id_fkey"
            columns: ["reorder_po_id"]
            isOneToOne: false
            referencedRelation: "mf_purchase_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_shortages_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "mf_units"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_unit_types: {
        Row: {
          appliance_specs: Json | null
          bathrooms: number | null
          bedrooms: number | null
          cabinet_count: number | null
          created_at: string | null
          finish_schedule: Json | null
          floor_plan_url: string | null
          id: string
          is_ada: boolean | null
          kitchen_elevation_url: string | null
          layout_type: string | null
          name: string
          project_id: string
          sqft: number | null
          type_code: string
          unit_count: number
          updated_at: string | null
        }
        Insert: {
          appliance_specs?: Json | null
          bathrooms?: number | null
          bedrooms?: number | null
          cabinet_count?: number | null
          created_at?: string | null
          finish_schedule?: Json | null
          floor_plan_url?: string | null
          id?: string
          is_ada?: boolean | null
          kitchen_elevation_url?: string | null
          layout_type?: string | null
          name: string
          project_id: string
          sqft?: number | null
          type_code: string
          unit_count?: number
          updated_at?: string | null
        }
        Update: {
          appliance_specs?: Json | null
          bathrooms?: number | null
          bedrooms?: number | null
          cabinet_count?: number | null
          created_at?: string | null
          finish_schedule?: Json | null
          floor_plan_url?: string | null
          id?: string
          is_ada?: boolean | null
          kitchen_elevation_url?: string | null
          layout_type?: string | null
          name?: string
          project_id?: string
          sqft?: number | null
          type_code?: string
          unit_count?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_unit_types_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_units: {
        Row: {
          building_id: string
          completed_at: string | null
          created_at: string | null
          dealer_id: string | null
          floor: number | null
          id: string
          install_cost: number | null
          install_crew: string | null
          install_date: string | null
          install_hours: number | null
          is_ada: boolean | null
          kit_id: string | null
          project_id: string
          punch_notes: string | null
          qr_code: string | null
          status: string | null
          unit_number: string
          unit_type_id: string | null
          updated_at: string | null
        }
        Insert: {
          building_id: string
          completed_at?: string | null
          created_at?: string | null
          dealer_id?: string | null
          floor?: number | null
          id?: string
          install_cost?: number | null
          install_crew?: string | null
          install_date?: string | null
          install_hours?: number | null
          is_ada?: boolean | null
          kit_id?: string | null
          project_id: string
          punch_notes?: string | null
          qr_code?: string | null
          status?: string | null
          unit_number: string
          unit_type_id?: string | null
          updated_at?: string | null
        }
        Update: {
          building_id?: string
          completed_at?: string | null
          created_at?: string | null
          dealer_id?: string | null
          floor?: number | null
          id?: string
          install_cost?: number | null
          install_crew?: string | null
          install_date?: string | null
          install_hours?: number | null
          is_ada?: boolean | null
          kit_id?: string | null
          project_id?: string
          punch_notes?: string | null
          qr_code?: string | null
          status?: string | null
          unit_number?: string
          unit_type_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_units_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_units_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_units_unit_type_id_fkey"
            columns: ["unit_type_id"]
            isOneToOne: false
            referencedRelation: "mf_unit_types"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_vendors: {
        Row: {
          address: string | null
          categories: string[] | null
          code: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string | null
          defect_rate_pct: number | null
          id: string
          is_active: boolean | null
          lead_time_days: number | null
          name: string
          notes: string | null
          on_time_pct: number | null
          payment_terms: string | null
          rating: number | null
          total_pos: number | null
          total_volume: number | null
          updated_at: string | null
        }
        Insert: {
          address?: string | null
          categories?: string[] | null
          code?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          defect_rate_pct?: number | null
          id?: string
          is_active?: boolean | null
          lead_time_days?: number | null
          name: string
          notes?: string | null
          on_time_pct?: number | null
          payment_terms?: string | null
          rating?: number | null
          total_pos?: number | null
          total_volume?: number | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          categories?: string[] | null
          code?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          defect_rate_pct?: number | null
          id?: string
          is_active?: boolean | null
          lead_time_days?: number | null
          name?: string
          notes?: string | null
          on_time_pct?: number | null
          payment_terms?: string | null
          rating?: number | null
          total_pos?: number | null
          total_volume?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      mf_warehouse_scans: {
        Row: {
          building_id: string | null
          condition: string | null
          damage_notes: string | null
          damage_photos: string[] | null
          id: string
          kit_id: string | null
          location: string | null
          missing_items: Json | null
          project_id: string
          qr_code: string | null
          scan_type: string
          scanned_at: string | null
          scanned_by: string | null
        }
        Insert: {
          building_id?: string | null
          condition?: string | null
          damage_notes?: string | null
          damage_photos?: string[] | null
          id?: string
          kit_id?: string | null
          location?: string | null
          missing_items?: Json | null
          project_id: string
          qr_code?: string | null
          scan_type: string
          scanned_at?: string | null
          scanned_by?: string | null
        }
        Update: {
          building_id?: string | null
          condition?: string | null
          damage_notes?: string | null
          damage_photos?: string[] | null
          id?: string
          kit_id?: string | null
          location?: string | null
          missing_items?: Json | null
          project_id?: string
          qr_code?: string | null
          scan_type?: string
          scanned_at?: string | null
          scanned_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_warehouse_scans_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_warehouse_scans_kit_id_fkey"
            columns: ["kit_id"]
            isOneToOne: false
            referencedRelation: "mf_kits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_warehouse_scans_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_warranty_claims: {
        Row: {
          building_id: string | null
          claim_type: string | null
          created_at: string | null
          description: string | null
          id: string
          items: Json | null
          photos: string[] | null
          project_id: string
          reorder_id: string | null
          resolved_at: string | null
          status: string | null
          unit_id: string | null
        }
        Insert: {
          building_id?: string | null
          claim_type?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          items?: Json | null
          photos?: string[] | null
          project_id: string
          reorder_id?: string | null
          resolved_at?: string | null
          status?: string | null
          unit_id?: string | null
        }
        Update: {
          building_id?: string | null
          claim_type?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          items?: Json | null
          photos?: string[] | null
          project_id?: string
          reorder_id?: string | null
          resolved_at?: string | null
          status?: string | null
          unit_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mf_warranty_claims_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_warranty_claims_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_warranty_claims_reorder_id_fkey"
            columns: ["reorder_id"]
            isOneToOne: false
            referencedRelation: "mf_reorders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_warranty_claims_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "mf_units"
            referencedColumns: ["id"]
          },
        ]
      }
      mf_waves: {
        Row: {
          building_id: string | null
          created_at: string | null
          dealer_id: string | null
          delivery_date: string | null
          id: string
          install_end: string | null
          install_start: string | null
          po_release_date: string | null
          project_id: string
          ship_date: string | null
          status: string | null
          unit_count: number | null
          updated_at: string | null
          wave_name: string | null
          wave_number: number
        }
        Insert: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delivery_date?: string | null
          id?: string
          install_end?: string | null
          install_start?: string | null
          po_release_date?: string | null
          project_id: string
          ship_date?: string | null
          status?: string | null
          unit_count?: number | null
          updated_at?: string | null
          wave_name?: string | null
          wave_number: number
        }
        Update: {
          building_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          delivery_date?: string | null
          id?: string
          install_end?: string | null
          install_start?: string | null
          po_release_date?: string | null
          project_id?: string
          ship_date?: string | null
          status?: string | null
          unit_count?: number | null
          updated_at?: string | null
          wave_name?: string | null
          wave_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "mf_waves_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "mf_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mf_waves_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "mf_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      migration_dependencies: {
        Row: {
          created_at: string | null
          depends_on_id: string
          id: string
          migration_id: string
        }
        Insert: {
          created_at?: string | null
          depends_on_id: string
          id?: string
          migration_id: string
        }
        Update: {
          created_at?: string | null
          depends_on_id?: string
          id?: string
          migration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "migration_dependencies_depends_on_id_fkey"
            columns: ["depends_on_id"]
            isOneToOne: false
            referencedRelation: "migration_history"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "migration_dependencies_migration_id_fkey"
            columns: ["migration_id"]
            isOneToOne: false
            referencedRelation: "migration_history"
            referencedColumns: ["id"]
          },
        ]
      }
      migration_history: {
        Row: {
          applied_at: string | null
          applied_by: string | null
          created_at: string | null
          description: string | null
          error_message: string | null
          execution_time: number | null
          id: string
          migration_name: string
          migration_sql: string
          migration_type: string | null
          migration_version: string
          rollback_sql: string | null
          status: string | null
        }
        Insert: {
          applied_at?: string | null
          applied_by?: string | null
          created_at?: string | null
          description?: string | null
          error_message?: string | null
          execution_time?: number | null
          id?: string
          migration_name: string
          migration_sql: string
          migration_type?: string | null
          migration_version: string
          rollback_sql?: string | null
          status?: string | null
        }
        Update: {
          applied_at?: string | null
          applied_by?: string | null
          created_at?: string | null
          description?: string | null
          error_message?: string | null
          execution_time?: number | null
          id?: string
          migration_name?: string
          migration_sql?: string
          migration_type?: string | null
          migration_version?: string
          rollback_sql?: string | null
          status?: string | null
        }
        Relationships: []
      }
      movement_tracking: {
        Row: {
          change_amount: number | null
          change_percentage: number | null
          created_at: string | null
          current_value: number | null
          entity_id: string
          entity_type: string
          id: string
          metric_name: string
          period_end: string
          period_start: string
          previous_value: number | null
        }
        Insert: {
          change_amount?: number | null
          change_percentage?: number | null
          created_at?: string | null
          current_value?: number | null
          entity_id: string
          entity_type: string
          id?: string
          metric_name: string
          period_end: string
          period_start: string
          previous_value?: number | null
        }
        Update: {
          change_amount?: number | null
          change_percentage?: number | null
          created_at?: string | null
          current_value?: number | null
          entity_id?: string
          entity_type?: string
          id?: string
          metric_name?: string
          period_end?: string
          period_start?: string
          previous_value?: number | null
        }
        Relationships: []
      }
      notes: {
        Row: {
          id: number
          title: string
        }
        Insert: {
          id?: never
          title: string
        }
        Update: {
          id?: never
          title?: string
        }
        Relationships: []
      }
      notification_templates: {
        Row: {
          body_template: string
          created_at: string | null
          created_by: string | null
          id: string
          name: string
          notification_type: string
          org_id: string
          subject_template: string | null
          template_key: string
          updated_at: string | null
          variables: Json | null
        }
        Insert: {
          body_template: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          name: string
          notification_type: string
          org_id: string
          subject_template?: string | null
          template_key: string
          updated_at?: string | null
          variables?: Json | null
        }
        Update: {
          body_template?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          name?: string
          notification_type?: string
          org_id?: string
          subject_template?: string | null
          template_key?: string
          updated_at?: string | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          is_read: boolean | null
          message: string
          notification_type: string
          org_id: string
          read_at: string | null
          source_id: string | null
          source_type: string | null
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message: string
          notification_type: string
          org_id: string
          read_at?: string | null
          source_id?: string | null
          source_type?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          is_read?: boolean | null
          message?: string
          notification_type?: string
          org_id?: string
          read_at?: string | null
          source_id?: string | null
          source_type?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      nps_scores: {
        Row: {
          category: string
          comment: string | null
          created_at: string | null
          created_by: string | null
          id: string
          org_id: string
          response_id: string
          score: number
        }
        Insert: {
          category: string
          comment?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          org_id: string
          response_id: string
          score: number
        }
        Update: {
          category?: string
          comment?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          org_id?: string
          response_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "nps_scores_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nps_scores_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nps_scores_response_id_fkey"
            columns: ["response_id"]
            isOneToOne: false
            referencedRelation: "survey_responses"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          item_code: string | null
          item_description: string
          notes: string | null
          order_id: string
          quantity: number
          total_price: number
          unit_price: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          item_code?: string | null
          item_description: string
          notes?: string | null
          order_id: string
          quantity: number
          total_price: number
          unit_price: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          item_code?: string | null
          item_description?: string
          notes?: string | null
          order_id?: string
          quantity?: number
          total_price?: number
          unit_price?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_localization: {
        Row: {
          created_at: string | null
          default_currency_id: string
          default_language_id: string
          default_locale_id: string
          id: string
          org_id: string
          supported_currencies: string[] | null
          supported_languages: string[] | null
          supported_locales: string[] | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          default_currency_id: string
          default_language_id: string
          default_locale_id: string
          id?: string
          org_id: string
          supported_currencies?: string[] | null
          supported_languages?: string[] | null
          supported_locales?: string[] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          default_currency_id?: string
          default_language_id?: string
          default_locale_id?: string
          id?: string
          org_id?: string
          supported_currencies?: string[] | null
          supported_languages?: string[] | null
          supported_locales?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organization_localization_default_currency_id_fkey"
            columns: ["default_currency_id"]
            isOneToOne: false
            referencedRelation: "currencies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_localization_default_language_id_fkey"
            columns: ["default_language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_localization_default_locale_id_fkey"
            columns: ["default_locale_id"]
            isOneToOne: false
            referencedRelation: "locales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_localization_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_localization_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          industry_id: string | null
          name: string
          org_id: string | null
          org_type: string | null
          orgid: number | null
          portal_url: string | null
          settings: Json | null
          slug: string | null
          status: string | null
          subscription_status: string | null
          tier: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          industry_id?: string | null
          name: string
          org_id?: string | null
          org_type?: string | null
          orgid?: number | null
          portal_url?: string | null
          settings?: Json | null
          slug?: string | null
          status?: string | null
          subscription_status?: string | null
          tier?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          industry_id?: string | null
          name?: string
          org_id?: string | null
          org_type?: string | null
          orgid?: number | null
          portal_url?: string | null
          settings?: Json | null
          slug?: string | null
          status?: string | null
          subscription_status?: string | null
          tier?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organizations_industry_id_fkey"
            columns: ["industry_id"]
            isOneToOne: false
            referencedRelation: "industries"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_campaigns: {
        Row: {
          campaign_type: string
          clicked_count: number | null
          created_at: string | null
          created_by: string | null
          delivered_count: number | null
          description: string | null
          end_date: string | null
          id: string
          metadata: Json | null
          name: string
          opened_count: number | null
          org_id: string
          replied_count: number | null
          sent_count: number | null
          start_date: string | null
          status: string | null
          tags: string[] | null
          total_contacts: number | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          campaign_type: string
          clicked_count?: number | null
          created_at?: string | null
          created_by?: string | null
          delivered_count?: number | null
          description?: string | null
          end_date?: string | null
          id?: string
          metadata?: Json | null
          name: string
          opened_count?: number | null
          org_id: string
          replied_count?: number | null
          sent_count?: number | null
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          total_contacts?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          campaign_type?: string
          clicked_count?: number | null
          created_at?: string | null
          created_by?: string | null
          delivered_count?: number | null
          description?: string | null
          end_date?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          opened_count?: number | null
          org_id?: string
          replied_count?: number | null
          sent_count?: number | null
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          total_contacts?: number | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "outreach_campaigns_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_campaigns_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_logs: {
        Row: {
          campaign_id: string | null
          clicked_at: string | null
          content: string | null
          created_at: string | null
          created_by: string | null
          delivered_at: string | null
          external_id: string | null
          from_email: string | null
          id: string
          lead_id: string | null
          log_type: string
          opened_at: string | null
          org_id: string
          phone_number: string | null
          replied_at: string | null
          sent_at: string | null
          sequence_id: string | null
          subject: string | null
          to_email: string | null
          tracking_data: Json | null
        }
        Insert: {
          campaign_id?: string | null
          clicked_at?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          delivered_at?: string | null
          external_id?: string | null
          from_email?: string | null
          id?: string
          lead_id?: string | null
          log_type: string
          opened_at?: string | null
          org_id: string
          phone_number?: string | null
          replied_at?: string | null
          sent_at?: string | null
          sequence_id?: string | null
          subject?: string | null
          to_email?: string | null
          tracking_data?: Json | null
        }
        Update: {
          campaign_id?: string | null
          clicked_at?: string | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          delivered_at?: string | null
          external_id?: string | null
          from_email?: string | null
          id?: string
          lead_id?: string | null
          log_type?: string
          opened_at?: string | null
          org_id?: string
          phone_number?: string | null
          replied_at?: string | null
          sent_at?: string | null
          sequence_id?: string | null
          subject?: string | null
          to_email?: string | null
          tracking_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "outreach_logs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "outreach_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_logs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "crm_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_logs_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "outreach_sequences"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_sequences: {
        Row: {
          campaign_id: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          sequence_type: string
          steps: Json | null
          updated_at: string | null
        }
        Insert: {
          campaign_id: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          sequence_type: string
          steps?: Json | null
          updated_at?: string | null
        }
        Update: {
          campaign_id?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          sequence_type?: string
          steps?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "outreach_sequences_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "outreach_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      page_versions: {
        Row: {
          change_summary: string | null
          content: Json | null
          created_at: string | null
          created_by: string | null
          excerpt: string | null
          id: string
          page_id: string
          raw_content: string | null
          title: string | null
          version: number
        }
        Insert: {
          change_summary?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          id?: string
          page_id: string
          raw_content?: string | null
          title?: string | null
          version: number
        }
        Update: {
          change_summary?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          excerpt?: string | null
          id?: string
          page_id?: string
          raw_content?: string | null
          title?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "page_versions_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      pages: {
        Row: {
          canonical_url: string | null
          content: Json | null
          created_at: string | null
          created_by: string | null
          depth: number | null
          excerpt: string | null
          expires_at: string | null
          id: string
          is_current_version: boolean | null
          is_public: boolean | null
          layout_id: string | null
          page_password: string | null
          page_type: string | null
          parent_id: string | null
          password_protected: boolean | null
          path: string
          published_at: string | null
          raw_content: string | null
          requires_auth: boolean | null
          scheduled_for: string | null
          seo_description: string | null
          seo_keywords: string[] | null
          seo_title: string | null
          site_id: string
          slug: string
          sort_order: number | null
          status: string | null
          template: string | null
          title: string
          updated_at: string | null
          updated_by: string | null
          version: number | null
        }
        Insert: {
          canonical_url?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          excerpt?: string | null
          expires_at?: string | null
          id?: string
          is_current_version?: boolean | null
          is_public?: boolean | null
          layout_id?: string | null
          page_password?: string | null
          page_type?: string | null
          parent_id?: string | null
          password_protected?: boolean | null
          path: string
          published_at?: string | null
          raw_content?: string | null
          requires_auth?: boolean | null
          scheduled_for?: string | null
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          site_id: string
          slug: string
          sort_order?: number | null
          status?: string | null
          template?: string | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          version?: number | null
        }
        Update: {
          canonical_url?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          excerpt?: string | null
          expires_at?: string | null
          id?: string
          is_current_version?: boolean | null
          is_public?: boolean | null
          layout_id?: string | null
          page_password?: string | null
          page_type?: string | null
          parent_id?: string | null
          password_protected?: boolean | null
          path?: string
          published_at?: string | null
          raw_content?: string | null
          requires_auth?: boolean | null
          scheduled_for?: string | null
          seo_description?: string | null
          seo_keywords?: string[] | null
          seo_title?: string | null
          site_id?: string
          slug?: string
          sort_order?: number | null
          status?: string | null
          template?: string | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_pages_layout"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "layouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pages_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      pallets: {
        Row: {
          created_at: string | null
          created_by: string | null
          fulfillment_center_id: string | null
          height: number | null
          id: string
          length: number | null
          location_code: string | null
          org_id: string
          pallet_number: string
          pallet_type: string | null
          status: string | null
          updated_at: string | null
          weight: number | null
          width: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          fulfillment_center_id?: string | null
          height?: number | null
          id?: string
          length?: number | null
          location_code?: string | null
          org_id: string
          pallet_number: string
          pallet_type?: string | null
          status?: string | null
          updated_at?: string | null
          weight?: number | null
          width?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          fulfillment_center_id?: string | null
          height?: number | null
          id?: string
          length?: number | null
          location_code?: string | null
          org_id?: string
          pallet_number?: string
          pallet_type?: string | null
          status?: string | null
          updated_at?: string | null
          weight?: number | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pallets_fulfillment_center_id_fkey"
            columns: ["fulfillment_center_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pallets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pallets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_methods: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          is_default: boolean | null
          metadata: Json | null
          method_type: string
          name: string
          org_id: string
          provider: string | null
          provider_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          metadata?: Json | null
          method_type: string
          name: string
          org_id: string
          provider?: string | null
          provider_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          metadata?: Json | null
          method_type?: string
          name?: string
          org_id?: string
          provider?: string | null
          provider_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_methods_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_methods_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          description: string | null
          id: string
          metadata: Json | null
          org_id: string
          payment_method_id: string | null
          processed_at: string | null
          reference_id: string | null
          status: string
          transaction_id: string
          transaction_type: string
          updated_at: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          org_id: string
          payment_method_id?: string | null
          processed_at?: string | null
          reference_id?: string | null
          status: string
          transaction_id: string
          transaction_type: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          org_id?: string
          payment_method_id?: string | null
          processed_at?: string | null
          reference_id?: string | null
          status?: string
          transaction_id?: string
          transaction_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_payment_method_id_fkey"
            columns: ["payment_method_id"]
            isOneToOne: false
            referencedRelation: "payment_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          content: string
          created_at: string | null
          id: number
          title: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: never
          title: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: never
          title?: string
          user_id?: string | null
        }
        Relationships: []
      }
      "Product Categories": {
        Row: {
          created_at: string
          id: number
          industry: string | null
          name: string | null
          type: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          industry?: string | null
          name?: string | null
          type?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          industry?: string | null
          name?: string | null
          type?: string | null
        }
        Relationships: []
      }
      Product_subcategories: {
        Row: {
          created_at: string
          id: number
        }
        Insert: {
          created_at?: string
          id?: number
        }
        Update: {
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      product_tier_pricing: {
        Row: {
          created_at: string | null
          dealer_price: number
          effective_from: string | null
          effective_to: string | null
          id: string
          map_price: number | null
          product_id: string | null
          tier: string
          volume_breaks: Json | null
        }
        Insert: {
          created_at?: string | null
          dealer_price: number
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          map_price?: number | null
          product_id?: string | null
          tier: string
          volume_breaks?: Json | null
        }
        Update: {
          created_at?: string | null
          dealer_price?: number
          effective_from?: string | null
          effective_to?: string | null
          id?: string
          map_price?: number | null
          product_id?: string | null
          tier?: string
          volume_breaks?: Json | null
        }
        Relationships: []
      }
      products: {
        Row: {
          access_level: string | null
          category: string | null
          content: Json | null
          created_at: string | null
          created_by: string | null
          description: string | null
          external_url: string | null
          id: string
          is_active: boolean | null
          is_featured: boolean | null
          keywords: string[] | null
          media_urls: string[] | null
          name: string
          org_id: string
          product_type: string
          required_features: string[] | null
          slug: string
          sort_order: number | null
          tags: string[] | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          access_level?: string | null
          category?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          external_url?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          keywords?: string[] | null
          media_urls?: string[] | null
          name: string
          org_id: string
          product_type: string
          required_features?: string[] | null
          slug: string
          sort_order?: number | null
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          access_level?: string | null
          category?: string | null
          content?: Json | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          external_url?: string | null
          id?: string
          is_active?: boolean | null
          is_featured?: boolean | null
          keywords?: string[] | null
          media_urls?: string[] | null
          name?: string
          org_id?: string
          product_type?: string
          required_features?: string[] | null
          slug?: string
          sort_order?: number | null
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          created_at: string | null
          dealer_id: string | null
          dealer_type: string | null
          department: string | null
          email: string
          full_name: string | null
          id: string
          is_gc_employee: boolean | null
          job_title: string | null
          last_login_at: string | null
          membership_tier: string | null
          onboarded_at: string | null
          phone: string | null
          role: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string | null
          dealer_id?: string | null
          dealer_type?: string | null
          department?: string | null
          email: string
          full_name?: string | null
          id: string
          is_gc_employee?: boolean | null
          job_title?: string | null
          last_login_at?: string | null
          membership_tier?: string | null
          onboarded_at?: string | null
          phone?: string | null
          role?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string | null
          dealer_id?: string | null
          dealer_type?: string | null
          department?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_gc_employee?: boolean | null
          job_title?: string | null
          last_login_at?: string | null
          membership_tier?: string | null
          onboarded_at?: string | null
          phone?: string | null
          role?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      project_milestones: {
        Row: {
          actual_end: string | null
          actual_start: string | null
          assigned_name: string | null
          assigned_to: string | null
          attachments: Json | null
          completion_pct: number | null
          created_at: string | null
          depends_on: string[] | null
          description: string | null
          id: string
          notes: string | null
          phase: Database["public"]["Enums"]["project_phase"]
          planned_end: string | null
          planned_start: string | null
          project_id: string
          sort_order: number | null
          status: Database["public"]["Enums"]["milestone_status"] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          actual_end?: string | null
          actual_start?: string | null
          assigned_name?: string | null
          assigned_to?: string | null
          attachments?: Json | null
          completion_pct?: number | null
          created_at?: string | null
          depends_on?: string[] | null
          description?: string | null
          id?: string
          notes?: string | null
          phase: Database["public"]["Enums"]["project_phase"]
          planned_end?: string | null
          planned_start?: string | null
          project_id: string
          sort_order?: number | null
          status?: Database["public"]["Enums"]["milestone_status"] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          actual_end?: string | null
          actual_start?: string | null
          assigned_name?: string | null
          assigned_to?: string | null
          attachments?: Json | null
          completion_pct?: number | null
          created_at?: string | null
          depends_on?: string[] | null
          description?: string | null
          id?: string
          notes?: string | null
          phase?: Database["public"]["Enums"]["project_phase"]
          planned_end?: string | null
          planned_start?: string | null
          project_id?: string
          sort_order?: number | null
          status?: Database["public"]["Enums"]["milestone_status"] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      project_updates: {
        Row: {
          attachments: Json | null
          author_id: string | null
          author_name: string
          body: string
          created_at: string | null
          id: string
          is_internal: boolean | null
          metadata: Json | null
          milestone_id: string | null
          project_id: string
          title: string | null
          update_type: string | null
        }
        Insert: {
          attachments?: Json | null
          author_id?: string | null
          author_name: string
          body: string
          created_at?: string | null
          id?: string
          is_internal?: boolean | null
          metadata?: Json | null
          milestone_id?: string | null
          project_id: string
          title?: string | null
          update_type?: string | null
        }
        Update: {
          attachments?: Json | null
          author_id?: string | null
          author_name?: string
          body?: string
          created_at?: string | null
          id?: string
          is_internal?: boolean | null
          metadata?: Json | null
          milestone_id?: string | null
          project_id?: string
          title?: string | null
          update_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_updates_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          billing_plan: string | null
          company_id: string | null
          created_at: string | null
          created_by: string | null
          deployed: boolean | null
          id: string
          metadata: Json | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          billing_plan?: string | null
          company_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deployed?: boolean | null
          id?: string
          metadata?: Json | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          billing_plan?: string | null
          company_id?: string | null
          created_at?: string | null
          created_by?: string | null
          deployed?: boolean | null
          id?: string
          metadata?: Json | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_executions: {
        Row: {
          completed_at: string | null
          cost_estimate: number | null
          created_at: string | null
          error_message: string | null
          execution_time: number | null
          final_prompt: string
          id: string
          input_variables: Json | null
          model_name: string
          model_provider: string
          response_content: string | null
          status: string | null
          template_id: string | null
          token_usage: Json | null
          user_feedback: string | null
          user_id: string | null
          user_rating: number | null
        }
        Insert: {
          completed_at?: string | null
          cost_estimate?: number | null
          created_at?: string | null
          error_message?: string | null
          execution_time?: number | null
          final_prompt: string
          id?: string
          input_variables?: Json | null
          model_name: string
          model_provider: string
          response_content?: string | null
          status?: string | null
          template_id?: string | null
          token_usage?: Json | null
          user_feedback?: string | null
          user_id?: string | null
          user_rating?: number | null
        }
        Update: {
          completed_at?: string | null
          cost_estimate?: number | null
          created_at?: string | null
          error_message?: string | null
          execution_time?: number | null
          final_prompt?: string
          id?: string
          input_variables?: Json | null
          model_name?: string
          model_provider?: string
          response_content?: string | null
          status?: string | null
          template_id?: string | null
          token_usage?: Json | null
          user_feedback?: string | null
          user_id?: string | null
          user_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "prompt_executions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "prompt_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_template_versions: {
        Row: {
          change_description: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_current: boolean | null
          is_published: boolean | null
          system_prompt: string | null
          template_content: string
          template_id: string
          variables: Json | null
          version_name: string | null
          version_number: number
        }
        Insert: {
          change_description?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_current?: boolean | null
          is_published?: boolean | null
          system_prompt?: string | null
          template_content: string
          template_id: string
          variables?: Json | null
          version_name?: string | null
          version_number: number
        }
        Update: {
          change_description?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_current?: boolean | null
          is_published?: boolean | null
          system_prompt?: string | null
          template_content?: string
          template_id?: string
          variables?: Json | null
          version_name?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "prompt_template_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "prompt_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_templates: {
        Row: {
          average_rating: number | null
          category: string | null
          created_at: string | null
          created_by: string | null
          default_values: Json | null
          description: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          last_used_at: string | null
          max_tokens: number | null
          model_provider: string | null
          name: string
          org_id: string
          recommended_model: string | null
          required_variables: string[] | null
          slug: string
          status: string | null
          system_prompt: string | null
          tags: string[] | null
          temperature: number | null
          template_content: string
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
          variables: Json | null
        }
        Insert: {
          average_rating?: number | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          default_values?: Json | null
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_used_at?: string | null
          max_tokens?: number | null
          model_provider?: string | null
          name: string
          org_id: string
          recommended_model?: string | null
          required_variables?: string[] | null
          slug: string
          status?: string | null
          system_prompt?: string | null
          tags?: string[] | null
          temperature?: number | null
          template_content: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Update: {
          average_rating?: number | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          default_values?: Json | null
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          last_used_at?: string | null
          max_tokens?: number | null
          model_provider?: string | null
          name?: string
          org_id?: string
          recommended_model?: string | null
          required_variables?: string[] | null
          slug?: string
          status?: string | null
          system_prompt?: string | null
          tags?: string[] | null
          temperature?: number | null
          template_content?: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "prompt_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prompt_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string
          address_street: string | null
          address_zip: string | null
          city: string | null
          company_id: string | null
          created_at: string | null
          dealer_id: string | null
          id: string
          latitude: number | null
          longitude: number | null
          management_company: string | null
          manager_email: string | null
          manager_phone: string | null
          name: string
          notes: string | null
          owner_company: string | null
          permit_number: string | null
          project_id: string | null
          property_manager: string | null
          property_type_gc: string | null
          reno_budget: number | null
          reno_end_date: string | null
          reno_scope: string | null
          reno_start_date: string | null
          state: string | null
          status_gc: string | null
          total_buildings: number | null
          total_units: number | null
          type: string | null
          updated_at: string | null
          year_built: number | null
          zip: string | null
        }
        Insert: {
          address: string
          address_street?: string | null
          address_zip?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          management_company?: string | null
          manager_email?: string | null
          manager_phone?: string | null
          name: string
          notes?: string | null
          owner_company?: string | null
          permit_number?: string | null
          project_id?: string | null
          property_manager?: string | null
          property_type_gc?: string | null
          reno_budget?: number | null
          reno_end_date?: string | null
          reno_scope?: string | null
          reno_start_date?: string | null
          state?: string | null
          status_gc?: string | null
          total_buildings?: number | null
          total_units?: number | null
          type?: string | null
          updated_at?: string | null
          year_built?: number | null
          zip?: string | null
        }
        Update: {
          address?: string
          address_street?: string | null
          address_zip?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string | null
          dealer_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          management_company?: string | null
          manager_email?: string | null
          manager_phone?: string | null
          name?: string
          notes?: string | null
          owner_company?: string | null
          permit_number?: string | null
          project_id?: string | null
          property_manager?: string | null
          property_type_gc?: string | null
          reno_budget?: number | null
          reno_end_date?: string | null
          reno_scope?: string | null
          reno_start_date?: string | null
          state?: string | null
          status_gc?: string | null
          total_buildings?: number | null
          total_units?: number | null
          type?: string | null
          updated_at?: string | null
          year_built?: number | null
          zip?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      property_buildings: {
        Row: {
          address_notes: string | null
          created_at: string | null
          floors: number | null
          id: string
          name: string
          property_id: string
          sort_order: number | null
          unit_count: number | null
        }
        Insert: {
          address_notes?: string | null
          created_at?: string | null
          floors?: number | null
          id?: string
          name: string
          property_id: string
          sort_order?: number | null
          unit_count?: number | null
        }
        Update: {
          address_notes?: string | null
          created_at?: string | null
          floors?: number | null
          id?: string
          name?: string
          property_id?: string
          sort_order?: number | null
          unit_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "property_buildings_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_units: {
        Row: {
          assigned_crew: string | null
          bathrooms: number | null
          bedrooms: number | null
          building_id: string | null
          cabinet_package: Json | null
          created_at: string | null
          floor: number | null
          id: string
          is_occupied: boolean | null
          notes: string | null
          order_id: string | null
          photos: Json | null
          property_id: string
          quote_id: string | null
          reno_end_date: string | null
          reno_start_date: string | null
          reno_status: Database["public"]["Enums"]["unit_reno_status"] | null
          sqft: number | null
          tenant_move_in: string | null
          tenant_move_out: string | null
          unit_number: string
          unit_type: string | null
          updated_at: string | null
        }
        Insert: {
          assigned_crew?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          building_id?: string | null
          cabinet_package?: Json | null
          created_at?: string | null
          floor?: number | null
          id?: string
          is_occupied?: boolean | null
          notes?: string | null
          order_id?: string | null
          photos?: Json | null
          property_id: string
          quote_id?: string | null
          reno_end_date?: string | null
          reno_start_date?: string | null
          reno_status?: Database["public"]["Enums"]["unit_reno_status"] | null
          sqft?: number | null
          tenant_move_in?: string | null
          tenant_move_out?: string | null
          unit_number: string
          unit_type?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_crew?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          building_id?: string | null
          cabinet_package?: Json | null
          created_at?: string | null
          floor?: number | null
          id?: string
          is_occupied?: boolean | null
          notes?: string | null
          order_id?: string | null
          photos?: Json | null
          property_id?: string
          quote_id?: string | null
          reno_end_date?: string | null
          reno_start_date?: string | null
          reno_status?: Database["public"]["Enums"]["unit_reno_status"] | null
          sqft?: number | null
          tenant_move_in?: string | null
          tenant_move_out?: string | null
          unit_number?: string
          unit_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "property_units_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "property_buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_units_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      public_scores: {
        Row: {
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          max_score: number | null
          review_count: number | null
          score_type: string
          score_value: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          max_score?: number | null
          review_count?: number | null
          score_type: string
          score_value: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          max_score?: number | null
          review_count?: number | null
          score_type?: string
          score_value?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      punch_list_items: {
        Row: {
          created_at: string | null
          description: string
          id: string
          install_id: string | null
          photo_url: string | null
          resolved_at: string | null
          status: string | null
        }
        Insert: {
          created_at?: string | null
          description: string
          id?: string
          install_id?: string | null
          photo_url?: string | null
          resolved_at?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          id?: string
          install_id?: string | null
          photo_url?: string | null
          resolved_at?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "punch_list_items_install_id_fkey"
            columns: ["install_id"]
            isOneToOne: false
            referencedRelation: "installs"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_orders: {
        Row: {
          created_at: string | null
          created_by: string | null
          currency: string | null
          expected_delivery_date: string | null
          id: string
          notes: string | null
          order_date: string
          order_number: string
          org_id: string
          reference_number: string | null
          status: string | null
          subtotal: number | null
          tax_amount: number | null
          terms_and_conditions: string | null
          total_amount: number
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          expected_delivery_date?: string | null
          id?: string
          notes?: string | null
          order_date: string
          order_number: string
          org_id: string
          reference_number?: string | null
          status?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          terms_and_conditions?: string | null
          total_amount: number
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          expected_delivery_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          order_number?: string
          org_id?: string
          reference_number?: string | null
          status?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          terms_and_conditions?: string | null
          total_amount?: number
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "purchase_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      quote_items: {
        Row: {
          created_at: string | null
          id: string
          item_code: string | null
          item_description: string
          notes: string | null
          quantity: number
          quote_id: string
          total_price: number
          unit_price: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          item_code?: string | null
          item_description: string
          notes?: string | null
          quantity: number
          quote_id: string
          total_price: number
          unit_price: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          item_code?: string | null
          item_description?: string
          notes?: string | null
          quantity?: number
          quote_id?: string
          total_price?: number
          unit_price?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quote_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes: {
        Row: {
          created_at: string | null
          created_by: string | null
          currency: string | null
          customer_id: string | null
          id: string
          notes: string | null
          org_id: string
          quote_date: string
          quote_name: string | null
          quote_number: string
          status: string | null
          subtotal: number | null
          tax_amount: number | null
          terms_and_conditions: string | null
          total_amount: number
          updated_at: string | null
          valid_until: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id?: string | null
          id?: string
          notes?: string | null
          org_id: string
          quote_date: string
          quote_name?: string | null
          quote_number: string
          status?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          terms_and_conditions?: string | null
          total_amount: number
          updated_at?: string | null
          valid_until?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          customer_id?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          quote_date?: string
          quote_name?: string | null
          quote_number?: string
          status?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          terms_and_conditions?: string | null
          total_amount?: number
          updated_at?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      recurring_expenses: {
        Row: {
          amount: number
          category_id: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string | null
          end_date: string | null
          id: string
          is_active: boolean | null
          name: string
          next_occurrence: string | null
          org_id: string
          recurrence_pattern: string
          start_date: string
          updated_at: string | null
          vendor_id: string | null
        }
        Insert: {
          amount: number
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          next_occurrence?: string | null
          org_id: string
          recurrence_pattern: string
          start_date: string
          updated_at?: string | null
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          next_occurrence?: string | null
          org_id?: string
          recurrence_pattern?: string
          start_date?: string
          updated_at?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recurring_expenses_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "expense_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_expenses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recurring_expenses_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      registry_dependencies: {
        Row: {
          created_at: string | null
          dependency_id: string
          dependency_type: string | null
          id: string
          item_id: string
          version_constraint: string | null
        }
        Insert: {
          created_at?: string | null
          dependency_id: string
          dependency_type?: string | null
          id?: string
          item_id: string
          version_constraint?: string | null
        }
        Update: {
          created_at?: string | null
          dependency_id?: string
          dependency_type?: string | null
          id?: string
          item_id?: string
          version_constraint?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registry_dependencies_dependency_id_fkey"
            columns: ["dependency_id"]
            isOneToOne: false
            referencedRelation: "registry_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registry_dependencies_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "registry_items"
            referencedColumns: ["id"]
          },
        ]
      }
      registry_item_versions: {
        Row: {
          changelog: string | null
          content: Json
          created_at: string | null
          created_by: string | null
          id: string
          item_id: string
          metadata: Json | null
          status: string | null
          version: string
          version_name: string | null
        }
        Insert: {
          changelog?: string | null
          content: Json
          created_at?: string | null
          created_by?: string | null
          id?: string
          item_id: string
          metadata?: Json | null
          status?: string | null
          version: string
          version_name?: string | null
        }
        Update: {
          changelog?: string | null
          content?: Json
          created_at?: string | null
          created_by?: string | null
          id?: string
          item_id?: string
          metadata?: Json | null
          status?: string | null
          version?: string
          version_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registry_item_versions_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "registry_items"
            referencedColumns: ["id"]
          },
        ]
      }
      registry_items: {
        Row: {
          category: string | null
          content: Json
          created_at: string | null
          created_by: string | null
          description: string | null
          download_count: number | null
          id: string
          is_featured: boolean | null
          is_latest: boolean | null
          is_public: boolean | null
          item_type: string
          keywords: string[] | null
          metadata: Json | null
          name: string
          org_id: string
          rating: number | null
          slug: string
          tags: string[] | null
          updated_at: string | null
          usage_count: number | null
          version: string | null
        }
        Insert: {
          category?: string | null
          content: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          download_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_latest?: boolean | null
          is_public?: boolean | null
          item_type: string
          keywords?: string[] | null
          metadata?: Json | null
          name: string
          org_id: string
          rating?: number | null
          slug: string
          tags?: string[] | null
          updated_at?: string | null
          usage_count?: number | null
          version?: string | null
        }
        Update: {
          category?: string | null
          content?: Json
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          download_count?: number | null
          id?: string
          is_featured?: boolean | null
          is_latest?: boolean | null
          is_public?: boolean | null
          item_type?: string
          keywords?: string[] | null
          metadata?: Json | null
          name?: string
          org_id?: string
          rating?: number | null
          slug?: string
          tags?: string[] | null
          updated_at?: string | null
          usage_count?: number | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registry_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registry_items_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      report_subscriptions: {
        Row: {
          created_at: string | null
          delivery_method: string | null
          frequency: string
          id: string
          is_active: boolean | null
          last_sent_at: string | null
          next_send_at: string | null
          template_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          delivery_method?: string | null
          frequency: string
          id?: string
          is_active?: boolean | null
          last_sent_at?: string | null
          next_send_at?: string | null
          template_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          delivery_method?: string | null
          frequency?: string
          id?: string
          is_active?: boolean | null
          last_sent_at?: string | null
          next_send_at?: string | null
          template_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "report_subscriptions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "report_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      report_templates: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          report_type: string
          template_config: Json
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          report_type: string
          template_config: Json
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          report_type?: string
          template_config?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "report_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "report_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reputation_badges: {
        Row: {
          badge_type: string | null
          created_at: string | null
          created_by: string | null
          criteria: Json | null
          description: string | null
          icon_url: string | null
          id: string
          is_active: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          updated_at: string | null
        }
        Insert: {
          badge_type?: string | null
          created_at?: string | null
          created_by?: string | null
          criteria?: Json | null
          description?: string | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          updated_at?: string | null
        }
        Update: {
          badge_type?: string | null
          created_at?: string | null
          created_by?: string | null
          criteria?: Json | null
          description?: string | null
          icon_url?: string | null
          id?: string
          is_active?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reputation_badges_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reputation_badges_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      research_findings: {
        Row: {
          confidence_level: string | null
          created_at: string | null
          created_by: string | null
          description: string
          evidence_data: Json | null
          finding_type: string | null
          id: string
          priority: string | null
          project_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          confidence_level?: string | null
          created_at?: string | null
          created_by?: string | null
          description: string
          evidence_data?: Json | null
          finding_type?: string | null
          id?: string
          priority?: string | null
          project_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          confidence_level?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string
          evidence_data?: Json | null
          finding_type?: string | null
          id?: string
          priority?: string | null
          project_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "research_findings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "research_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      research_projects: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          end_date: string | null
          id: string
          lead_researcher: string | null
          name: string
          org_id: string
          project_type: string
          start_date: string | null
          status: string | null
          tags: string[] | null
          team_members: string[] | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          lead_researcher?: string | null
          name: string
          org_id: string
          project_type: string
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          team_members?: string[] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          id?: string
          lead_researcher?: string | null
          name?: string
          org_id?: string
          project_type?: string
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          team_members?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "research_projects_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "research_projects_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      revenue_records: {
        Row: {
          amount: number
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string | null
          id: string
          metadata: Json | null
          org_id: string
          revenue_date: string
          revenue_source: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          org_id: string
          revenue_date: string
          revenue_source: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          metadata?: Json | null
          org_id?: string
          revenue_date?: string
          revenue_source?: string
        }
        Relationships: [
          {
            foreignKeyName: "revenue_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revenue_records_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          author_email: string | null
          author_id: string | null
          author_name: string | null
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          is_verified: boolean | null
          moderated_at: string | null
          moderated_by: string | null
          org_id: string
          rating: number
          status: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          author_email?: string | null
          author_id?: string | null
          author_name?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          moderated_at?: string | null
          moderated_by?: string | null
          org_id: string
          rating: number
          status?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          author_email?: string | null
          author_id?: string | null
          author_name?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          is_verified?: boolean | null
          moderated_at?: string | null
          moderated_by?: string | null
          org_id?: string
          rating?: number
          status?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      room_members: {
        Row: {
          created_at: string | null
          role: string | null
          room_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          role?: string | null
          room_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          role?: string | null
          room_id?: string
          user_id?: string
        }
        Relationships: []
      }
      sanity_datasets: {
        Row: {
          api_version: string | null
          created_at: string | null
          created_by: string | null
          dataset_name: string
          id: string
          is_public: boolean | null
          last_sync_at: string | null
          next_sync_at: string | null
          org_id: string
          project_id: string
          site_id: string | null
          sync_enabled: boolean | null
          sync_frequency: string | null
          token_encrypted: string | null
          updated_at: string | null
          webhook_secret: string | null
          webhook_url: string | null
        }
        Insert: {
          api_version?: string | null
          created_at?: string | null
          created_by?: string | null
          dataset_name: string
          id?: string
          is_public?: boolean | null
          last_sync_at?: string | null
          next_sync_at?: string | null
          org_id: string
          project_id: string
          site_id?: string | null
          sync_enabled?: boolean | null
          sync_frequency?: string | null
          token_encrypted?: string | null
          updated_at?: string | null
          webhook_secret?: string | null
          webhook_url?: string | null
        }
        Update: {
          api_version?: string | null
          created_at?: string | null
          created_by?: string | null
          dataset_name?: string
          id?: string
          is_public?: boolean | null
          last_sync_at?: string | null
          next_sync_at?: string | null
          org_id?: string
          project_id?: string
          site_id?: string | null
          sync_enabled?: boolean | null
          sync_frequency?: string | null
          token_encrypted?: string | null
          updated_at?: string | null
          webhook_secret?: string | null
          webhook_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sanity_datasets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sanity_datasets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sanity_datasets_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      sanity_documents: {
        Row: {
          created_at: string | null
          dataset_id: string
          document_data: Json | null
          document_type: string
          id: string
          last_synced_at: string | null
          local_entity_id: string | null
          local_entity_type: string | null
          metadata: Json | null
          revision: string | null
          sanity_created_at: string | null
          sanity_id: string
          sanity_updated_at: string | null
          sync_error: string | null
          sync_status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          dataset_id: string
          document_data?: Json | null
          document_type: string
          id?: string
          last_synced_at?: string | null
          local_entity_id?: string | null
          local_entity_type?: string | null
          metadata?: Json | null
          revision?: string | null
          sanity_created_at?: string | null
          sanity_id: string
          sanity_updated_at?: string | null
          sync_error?: string | null
          sync_status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          dataset_id?: string
          document_data?: Json | null
          document_type?: string
          id?: string
          last_synced_at?: string | null
          local_entity_id?: string | null
          local_entity_type?: string | null
          metadata?: Json | null
          revision?: string | null
          sanity_created_at?: string | null
          sanity_id?: string
          sanity_updated_at?: string | null
          sync_error?: string | null
          sync_status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sanity_documents_dataset_id_fkey"
            columns: ["dataset_id"]
            isOneToOne: false
            referencedRelation: "sanity_datasets"
            referencedColumns: ["id"]
          },
        ]
      }
      sanity_previews: {
        Row: {
          created_at: string | null
          created_by: string | null
          dataset_id: string
          document_id: string
          expires_at: string | null
          id: string
          is_draft: boolean | null
          preview_data: Json | null
          preview_secret: string | null
          preview_url: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          dataset_id: string
          document_id: string
          expires_at?: string | null
          id?: string
          is_draft?: boolean | null
          preview_data?: Json | null
          preview_secret?: string | null
          preview_url?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          dataset_id?: string
          document_id?: string
          expires_at?: string | null
          id?: string
          is_draft?: boolean | null
          preview_data?: Json | null
          preview_secret?: string | null
          preview_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sanity_previews_dataset_id_fkey"
            columns: ["dataset_id"]
            isOneToOne: false
            referencedRelation: "sanity_datasets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sanity_previews_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "sanity_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_slots: {
        Row: {
          booking_id: string | null
          booking_type: Database["public"]["Enums"]["booking_type"] | null
          created_at: string | null
          end_time: string
          id: string
          is_available: boolean | null
          recurrence: string | null
          slot_date: string
          staff_id: string
          start_time: string
        }
        Insert: {
          booking_id?: string | null
          booking_type?: Database["public"]["Enums"]["booking_type"] | null
          created_at?: string | null
          end_time: string
          id?: string
          is_available?: boolean | null
          recurrence?: string | null
          slot_date: string
          staff_id: string
          start_time: string
        }
        Update: {
          booking_id?: string | null
          booking_type?: Database["public"]["Enums"]["booking_type"] | null
          created_at?: string | null
          end_time?: string
          id?: string
          is_available?: boolean | null
          recurrence?: string | null
          slot_date?: string
          staff_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_slots_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_tasks: {
        Row: {
          created_at: string | null
          created_by: string | null
          cron_expression: string | null
          description: string | null
          failure_count: number | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          last_run_status: string | null
          max_runtime: string | null
          name: string
          next_run_at: string | null
          org_id: string
          run_at: string | null
          run_count: number | null
          schedule_type: string
          success_count: number | null
          task_config: Json | null
          task_type: string
          timezone: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          description?: string | null
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          max_runtime?: string | null
          name: string
          next_run_at?: string | null
          org_id: string
          run_at?: string | null
          run_count?: number | null
          schedule_type: string
          success_count?: number | null
          task_config?: Json | null
          task_type: string
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string | null
          description?: string | null
          failure_count?: number | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          last_run_status?: string | null
          max_runtime?: string | null
          name?: string
          next_run_at?: string | null
          org_id?: string
          run_at?: string | null
          run_count?: number | null
          schedule_type?: string
          success_count?: number | null
          task_config?: Json | null
          task_type?: string
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_tasks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_tasks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      segment_members: {
        Row: {
          added_at: string | null
          id: string
          score: number | null
          segment_id: string
          user_id: string
        }
        Insert: {
          added_at?: string | null
          id?: string
          score?: number | null
          segment_id: string
          user_id: string
        }
        Update: {
          added_at?: string | null
          id?: string
          score?: number | null
          segment_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "segment_members_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "audience_segments"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          actual_delivery_date: string | null
          carrier: string | null
          created_at: string | null
          created_by: string | null
          destination_address: Json | null
          dimensions: Json | null
          estimated_delivery_date: string | null
          fulfillment_center_id: string | null
          id: string
          org_id: string
          origin_address: Json | null
          service_type: string | null
          shipment_number: string
          shipped_date: string | null
          status: string | null
          tracking_number: string | null
          updated_at: string | null
          weight: number | null
        }
        Insert: {
          actual_delivery_date?: string | null
          carrier?: string | null
          created_at?: string | null
          created_by?: string | null
          destination_address?: Json | null
          dimensions?: Json | null
          estimated_delivery_date?: string | null
          fulfillment_center_id?: string | null
          id?: string
          org_id: string
          origin_address?: Json | null
          service_type?: string | null
          shipment_number: string
          shipped_date?: string | null
          status?: string | null
          tracking_number?: string | null
          updated_at?: string | null
          weight?: number | null
        }
        Update: {
          actual_delivery_date?: string | null
          carrier?: string | null
          created_at?: string | null
          created_by?: string | null
          destination_address?: Json | null
          dimensions?: Json | null
          estimated_delivery_date?: string | null
          fulfillment_center_id?: string | null
          id?: string
          org_id?: string
          origin_address?: Json | null
          service_type?: string | null
          shipment_number?: string
          shipped_date?: string | null
          status?: string | null
          tracking_number?: string | null
          updated_at?: string | null
          weight?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "shipments_fulfillment_center_id_fkey"
            columns: ["fulfillment_center_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_centers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shipments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      shortcodes: {
        Row: {
          cache_duration: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          handler_config: Json | null
          handler_type: string | null
          id: string
          is_active: boolean | null
          is_cacheable: boolean | null
          name: string
          org_id: string
          parameters: Json | null
          required_params: string[] | null
          syntax: string
          template_content: string | null
          updated_at: string | null
        }
        Insert: {
          cache_duration?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          handler_config?: Json | null
          handler_type?: string | null
          id?: string
          is_active?: boolean | null
          is_cacheable?: boolean | null
          name: string
          org_id: string
          parameters?: Json | null
          required_params?: string[] | null
          syntax: string
          template_content?: string | null
          updated_at?: string | null
        }
        Update: {
          cache_duration?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          handler_config?: Json | null
          handler_type?: string | null
          id?: string
          is_active?: boolean | null
          is_cacheable?: boolean | null
          name?: string
          org_id?: string
          parameters?: Json | null
          required_params?: string[] | null
          syntax?: string
          template_content?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shortcodes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shortcodes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      site_routes: {
        Row: {
          allowed_roles: string[] | null
          created_at: string | null
          description: string | null
          id: string
          is_public: boolean | null
          meta_tags: Json | null
          page_id: string | null
          path: string
          redirect_to: string | null
          requires_auth: boolean | null
          site_id: string
          status_code: number | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          allowed_roles?: string[] | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          meta_tags?: Json | null
          page_id?: string | null
          path: string
          redirect_to?: string | null
          requires_auth?: boolean | null
          site_id: string
          status_code?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          allowed_roles?: string[] | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_public?: boolean | null
          meta_tags?: Json | null
          page_id?: string | null
          path?: string
          redirect_to?: string | null
          requires_auth?: boolean | null
          site_id?: string
          status_code?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_site_routes_page"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "site_routes_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      sites: {
        Row: {
          analytics_code: string | null
          created_at: string | null
          created_by: string | null
          custom_css: string | null
          custom_headers: Json | null
          custom_js: string | null
          description: string | null
          domain: string | null
          favicon_url: string | null
          gtm_id: string | null
          id: string
          logo_url: string | null
          meta_description: string | null
          meta_keywords: string[] | null
          meta_title: string | null
          name: string
          org_id: string
          redirect_rules: Json | null
          robots_txt: string | null
          sitemap_url: string | null
          slug: string
          status: string | null
          subdomain: string | null
          theme_id: string | null
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          analytics_code?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_css?: string | null
          custom_headers?: Json | null
          custom_js?: string | null
          description?: string | null
          domain?: string | null
          favicon_url?: string | null
          gtm_id?: string | null
          id?: string
          logo_url?: string | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          name: string
          org_id: string
          redirect_rules?: Json | null
          robots_txt?: string | null
          sitemap_url?: string | null
          slug: string
          status?: string | null
          subdomain?: string | null
          theme_id?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          analytics_code?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_css?: string | null
          custom_headers?: Json | null
          custom_js?: string | null
          description?: string | null
          domain?: string | null
          favicon_url?: string | null
          gtm_id?: string | null
          id?: string
          logo_url?: string | null
          meta_description?: string | null
          meta_keywords?: string[] | null
          meta_title?: string | null
          name?: string
          org_id?: string
          redirect_rules?: Json | null
          robots_txt?: string | null
          sitemap_url?: string | null
          slug?: string
          status?: string | null
          subdomain?: string | null
          theme_id?: string | null
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_sites_theme"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "layouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      snapshot_schedules: {
        Row: {
          created_at: string | null
          created_by: string | null
          cron_expression: string
          description: string | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          metrics_filter: Json | null
          name: string
          next_run_at: string | null
          org_id: string
          timezone: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          cron_expression: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          metrics_filter?: Json | null
          name: string
          next_run_at?: string | null
          org_id: string
          timezone?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          cron_expression?: string
          description?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          metrics_filter?: Json | null
          name?: string
          next_run_at?: string | null
          org_id?: string
          timezone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "snapshot_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "snapshot_schedules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      snippet_usage: {
        Row: {
          context: string | null
          created_at: string | null
          created_by: string | null
          entity_id: string
          entity_type: string
          id: string
          props_used: Json | null
          snippet_id: string
        }
        Insert: {
          context?: string | null
          created_at?: string | null
          created_by?: string | null
          entity_id: string
          entity_type: string
          id?: string
          props_used?: Json | null
          snippet_id: string
        }
        Update: {
          context?: string | null
          created_at?: string | null
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          props_used?: Json | null
          snippet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "snippet_usage_snippet_id_fkey"
            columns: ["snippet_id"]
            isOneToOne: false
            referencedRelation: "snippets"
            referencedColumns: ["id"]
          },
        ]
      }
      snippets: {
        Row: {
          allowed_roles: string[] | null
          category: string | null
          content: string
          created_at: string | null
          created_by: string | null
          default_props: Json | null
          description: string | null
          id: string
          is_global: boolean | null
          is_public: boolean | null
          is_template: boolean | null
          language: string | null
          last_used_at: string | null
          name: string
          org_id: string
          required_props: string[] | null
          site_id: string | null
          slug: string
          snippet_type: string
          tags: string[] | null
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
          variables: Json | null
        }
        Insert: {
          allowed_roles?: string[] | null
          category?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          default_props?: Json | null
          description?: string | null
          id?: string
          is_global?: boolean | null
          is_public?: boolean | null
          is_template?: boolean | null
          language?: string | null
          last_used_at?: string | null
          name: string
          org_id: string
          required_props?: string[] | null
          site_id?: string | null
          slug: string
          snippet_type: string
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Update: {
          allowed_roles?: string[] | null
          category?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          default_props?: Json | null
          description?: string | null
          id?: string
          is_global?: boolean | null
          is_public?: boolean | null
          is_template?: boolean | null
          language?: string | null
          last_used_at?: string | null
          name?: string
          org_id?: string
          required_props?: string[] | null
          site_id?: string | null
          slug?: string
          snippet_type?: string
          tags?: string[] | null
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "snippets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "snippets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "snippets_site_id_fkey"
            columns: ["site_id"]
            isOneToOne: false
            referencedRelation: "sites"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_logs: {
        Row: {
          created_at: string | null
          error_message: string | null
          event_data: Json
          event_type: string
          id: string
          org_id: string
          processed: boolean | null
          processed_at: string | null
          retry_count: number | null
          stripe_event_id: string
        }
        Insert: {
          created_at?: string | null
          error_message?: string | null
          event_data: Json
          event_type: string
          id?: string
          org_id: string
          processed?: boolean | null
          processed_at?: string | null
          retry_count?: number | null
          stripe_event_id: string
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          event_data?: Json
          event_type?: string
          id?: string
          org_id?: string
          processed?: boolean | null
          processed_at?: string | null
          retry_count?: number | null
          stripe_event_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stripe_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stripe_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      sub_industries_: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          industries: string[] | null
          is_active: boolean | null
          keywords: string[] | null
          naics_code: string | null
          name: string
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          industries?: string[] | null
          is_active?: boolean | null
          keywords?: string[] | null
          naics_code?: string | null
          name: string
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          industries?: string[] | null
          is_active?: boolean | null
          keywords?: string[] | null
          naics_code?: string | null
          name?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      subscription_members: {
        Row: {
          created_at: string | null
          id: string
          joined_at: string | null
          role: string | null
          status: string | null
          subscription_id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          joined_at?: string | null
          role?: string | null
          status?: string | null
          subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          joined_at?: string | null
          role?: string | null
          status?: string | null
          subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_members_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "billing_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_usage: {
        Row: {
          created_at: string | null
          id: string
          is_billable: boolean | null
          period_end: string
          period_start: string
          subscription_id: string
          usage_data: Json | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_billable?: boolean | null
          period_end: string
          period_start: string
          subscription_id: string
          usage_data?: Json | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_billable?: boolean | null
          period_end?: string
          period_start?: string
          subscription_id?: string
          usage_data?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "subscription_usage_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "billing_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          company_id: string | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          id: string
          metadata: Json | null
          plan_name: string
          status: Database["public"]["Enums"]["subscription_status"] | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_end: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          company_id?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metadata?: Json | null
          plan_name: string
          status?: Database["public"]["Enums"]["subscription_status"] | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          metadata?: Json | null
          plan_name?: string
          status?: Database["public"]["Enums"]["subscription_status"] | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      support_categories: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          org_id: string
          priority_default: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          org_id: string
          priority_default?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          org_id?: string
          priority_default?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_categories_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_updates: {
        Row: {
          attachments: Json | null
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          is_internal: boolean | null
          ticket_id: string
          update_type: string | null
        }
        Insert: {
          attachments?: Json | null
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_internal?: boolean | null
          ticket_id: string
          update_type?: string | null
        }
        Update: {
          attachments?: Json | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_internal?: boolean | null
          ticket_id?: string
          update_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_updates_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_to: string | null
          category_id: string | null
          created_at: string | null
          created_by: string | null
          description: string
          id: string
          metadata: Json | null
          org_id: string
          priority: number | null
          requester_id: string | null
          resolution_notes: string | null
          resolved_at: string | null
          status: string | null
          subject: string
          tags: string[] | null
          ticket_number: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description: string
          id?: string
          metadata?: Json | null
          org_id: string
          priority?: number | null
          requester_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string | null
          subject: string
          tags?: string[] | null
          ticket_number: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          category_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string
          id?: string
          metadata?: Json | null
          org_id?: string
          priority?: number | null
          requester_id?: string | null
          resolution_notes?: string | null
          resolved_at?: string | null
          status?: string | null
          subject?: string
          tags?: string[] | null
          ticket_number?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "support_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          completed_at: string | null
          created_at: string | null
          id: string
          ip_address: unknown
          respondent_email: string | null
          respondent_id: string | null
          responses: Json | null
          status: string | null
          template_id: string
          user_agent: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          ip_address?: unknown
          respondent_email?: string | null
          respondent_id?: string | null
          responses?: Json | null
          status?: string | null
          template_id: string
          user_agent?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          ip_address?: unknown
          respondent_email?: string | null
          respondent_id?: string | null
          responses?: Json | null
          status?: string | null
          template_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "survey_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_templates: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          is_anonymous: boolean | null
          name: string
          org_id: string
          questions: Json | null
          survey_type: string | null
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_anonymous?: boolean | null
          name: string
          org_id: string
          questions?: Json | null
          survey_type?: string | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_anonymous?: boolean | null
          name?: string
          org_id?: string
          questions?: Json | null
          survey_type?: string | null
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "survey_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_templates_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      system_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          alert_type: string
          created_at: string | null
          id: string
          message: string
          metadata: Json | null
          org_id: string
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          source_id: string | null
          source_type: string | null
          status: string | null
          title: string
          triggered_at: string | null
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type: string
          created_at?: string | null
          id?: string
          message: string
          metadata?: Json | null
          org_id: string
          resolved_at?: string | null
          resolved_by?: string | null
          severity: string
          source_id?: string | null
          source_type?: string | null
          status?: string | null
          title: string
          triggered_at?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          alert_type?: string
          created_at?: string | null
          id?: string
          message?: string
          metadata?: Json | null
          org_id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          source_id?: string | null
          source_type?: string | null
          status?: string | null
          title?: string
          triggered_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "system_alerts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_alerts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tag_relationships: {
        Row: {
          context: string | null
          created_at: string | null
          created_by: string | null
          entity_id: string
          entity_type: string
          id: string
          relevance_score: number | null
          tag_id: string
        }
        Insert: {
          context?: string | null
          created_at?: string | null
          created_by?: string | null
          entity_id: string
          entity_type: string
          id?: string
          relevance_score?: number | null
          tag_id: string
        }
        Update: {
          context?: string | null
          created_at?: string | null
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          relevance_score?: number | null
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tag_relationships_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      tag_suggestions: {
        Row: {
          confidence_score: number
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          suggested_tag_id: string
          suggestion_reason: string | null
          suggestion_source: string | null
        }
        Insert: {
          confidence_score: number
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          suggested_tag_id: string
          suggestion_reason?: string | null
          suggestion_source?: string | null
        }
        Update: {
          confidence_score?: number
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          suggested_tag_id?: string
          suggestion_reason?: string | null
          suggestion_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tag_suggestions_suggested_tag_id_fkey"
            columns: ["suggested_tag_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      tags: {
        Row: {
          category: string | null
          color: string | null
          created_at: string | null
          created_by: string | null
          depth: number | null
          description: string | null
          icon: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          is_system: boolean | null
          last_used_at: string | null
          name: string
          org_id: string
          parent_id: string | null
          path: string | null
          slug: string
          updated_at: string | null
          updated_by: string | null
          usage_count: number | null
        }
        Insert: {
          category?: string | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          is_system?: boolean | null
          last_used_at?: string | null
          name: string
          org_id: string
          parent_id?: string | null
          path?: string | null
          slug: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Update: {
          category?: string | null
          color?: string | null
          created_at?: string | null
          created_by?: string | null
          depth?: number | null
          description?: string | null
          icon?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          is_system?: boolean | null
          last_used_at?: string | null
          name?: string
          org_id?: string
          parent_id?: string | null
          path?: string | null
          slug?: string
          updated_at?: string | null
          updated_by?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tags_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tags_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tags_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "tags"
            referencedColumns: ["id"]
          },
        ]
      }
      task_executions: {
        Row: {
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          execution_id: string
          execution_time: number | null
          id: string
          memory_used: number | null
          output_data: Json | null
          started_at: string | null
          status: string | null
          task_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          execution_id: string
          execution_time?: number | null
          id?: string
          memory_used?: number | null
          output_data?: Json | null
          started_at?: string | null
          status?: string | null
          task_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          execution_id?: string
          execution_time?: number | null
          id?: string
          memory_used?: number | null
          output_data?: Json | null
          started_at?: string | null
          status?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_executions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "scheduled_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_queue: {
        Row: {
          attempts: number | null
          completed_at: string | null
          created_at: string | null
          created_by: string | null
          delay_until: string | null
          error_message: string | null
          id: string
          max_attempts: number | null
          org_id: string
          payload: Json | null
          priority: number | null
          result: Json | null
          started_at: string | null
          status: string | null
          task_name: string
          task_type: string
          worker_id: string | null
        }
        Insert: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          delay_until?: string | null
          error_message?: string | null
          id?: string
          max_attempts?: number | null
          org_id: string
          payload?: Json | null
          priority?: number | null
          result?: Json | null
          started_at?: string | null
          status?: string | null
          task_name: string
          task_type: string
          worker_id?: string | null
        }
        Update: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          delay_until?: string | null
          error_message?: string | null
          id?: string
          max_attempts?: number | null
          org_id?: string
          payload?: Json | null
          priority?: number | null
          result?: Json | null
          started_at?: string | null
          status?: string | null
          task_name?: string
          task_type?: string
          worker_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_queue_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_queue_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      task_workers: {
        Row: {
          average_processing_time: number | null
          created_at: string | null
          id: string
          last_heartbeat_at: string | null
          last_task_at: string | null
          max_concurrent_tasks: number | null
          started_at: string | null
          status: string | null
          supported_task_types: string[] | null
          tasks_failed: number | null
          tasks_processed: number | null
          updated_at: string | null
          worker_id: string
          worker_name: string
          worker_type: string
        }
        Insert: {
          average_processing_time?: number | null
          created_at?: string | null
          id?: string
          last_heartbeat_at?: string | null
          last_task_at?: string | null
          max_concurrent_tasks?: number | null
          started_at?: string | null
          status?: string | null
          supported_task_types?: string[] | null
          tasks_failed?: number | null
          tasks_processed?: number | null
          updated_at?: string | null
          worker_id: string
          worker_name: string
          worker_type: string
        }
        Update: {
          average_processing_time?: number | null
          created_at?: string | null
          id?: string
          last_heartbeat_at?: string | null
          last_task_at?: string | null
          max_concurrent_tasks?: number | null
          started_at?: string | null
          status?: string | null
          supported_task_types?: string[] | null
          tasks_failed?: number | null
          tasks_processed?: number | null
          updated_at?: string | null
          worker_id?: string
          worker_name?: string
          worker_type?: string
        }
        Relationships: []
      }
      test_cases: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          expected_result: Json | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          name: string
          run_count: number | null
          success_count: number | null
          suite_id: string
          test_config: Json | null
          test_data: Json | null
          test_type: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          expected_result?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name: string
          run_count?: number | null
          success_count?: number | null
          suite_id: string
          test_config?: Json | null
          test_data?: Json | null
          test_type: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          expected_result?: Json | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name?: string
          run_count?: number | null
          success_count?: number | null
          suite_id?: string
          test_config?: Json | null
          test_data?: Json | null
          test_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_cases_suite_id_fkey"
            columns: ["suite_id"]
            isOneToOne: false
            referencedRelation: "test_suites"
            referencedColumns: ["id"]
          },
        ]
      }
      test_executions: {
        Row: {
          case_id: string | null
          completed_at: string | null
          created_at: string | null
          environment: string | null
          error_message: string | null
          execution_id: string
          execution_time: number | null
          id: string
          result: Json | null
          started_at: string | null
          status: string | null
          suite_id: string | null
          triggered_by: string | null
        }
        Insert: {
          case_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          environment?: string | null
          error_message?: string | null
          execution_id: string
          execution_time?: number | null
          id?: string
          result?: Json | null
          started_at?: string | null
          status?: string | null
          suite_id?: string | null
          triggered_by?: string | null
        }
        Update: {
          case_id?: string | null
          completed_at?: string | null
          created_at?: string | null
          environment?: string | null
          error_message?: string | null
          execution_id?: string
          execution_time?: number | null
          id?: string
          result?: Json | null
          started_at?: string | null
          status?: string | null
          suite_id?: string | null
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_executions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "test_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_executions_suite_id_fkey"
            columns: ["suite_id"]
            isOneToOne: false
            referencedRelation: "test_suites"
            referencedColumns: ["id"]
          },
        ]
      }
      test_suites: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          environment: string | null
          id: string
          is_active: boolean | null
          last_run_at: string | null
          name: string
          org_id: string
          success_rate: number | null
          suite_type: string
          test_count: number | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          environment?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name: string
          org_id: string
          success_rate?: number | null
          suite_type: string
          test_count?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          environment?: string | null
          id?: string
          is_active?: boolean | null
          last_run_at?: string | null
          name?: string
          org_id?: string
          success_rate?: number | null
          suite_type?: string
          test_count?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_suites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_suites_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      test_table: {
        Row: {
          created_at: string | null
          id: number
          message: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: number
          message?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: number
          message?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          author_company: string | null
          author_name: string
          author_photo_url: string | null
          author_title: string | null
          category: string | null
          content: string
          created_at: string | null
          created_by: string | null
          id: string
          is_featured: boolean | null
          is_public: boolean | null
          org_id: string
          tags: string[] | null
          updated_at: string | null
        }
        Insert: {
          author_company?: string | null
          author_name: string
          author_photo_url?: string | null
          author_title?: string | null
          category?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          org_id: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Update: {
          author_company?: string | null
          author_name?: string
          author_photo_url?: string | null
          author_title?: string | null
          category?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_featured?: boolean | null
          is_public?: boolean | null
          org_id?: string
          tags?: string[] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "testimonials_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      themes: {
        Row: {
          created_at: string | null
          created_by: string | null
          css_variables: Json | null
          description: string | null
          id: string
          is_active: boolean | null
          is_default: boolean | null
          is_public: boolean | null
          name: string
          org_id: string
          slug: string
          theme_data: Json
          updated_at: string | null
          usage_count: number | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          css_variables?: Json | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          is_public?: boolean | null
          name: string
          org_id: string
          slug: string
          theme_data: Json
          updated_at?: string | null
          usage_count?: number | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          css_variables?: Json | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_default?: boolean | null
          is_public?: boolean | null
          name?: string
          org_id?: string
          slug?: string
          theme_data?: Json
          updated_at?: string | null
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "themes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "themes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      todos: {
        Row: {
          id: number
          inserted_at: string
          is_complete: boolean | null
          task: string | null
          user_id: string
        }
        Insert: {
          id?: number
          inserted_at?: string
          is_complete?: boolean | null
          task?: string | null
          user_id: string
        }
        Update: {
          id?: number
          inserted_at?: string
          is_complete?: boolean | null
          task?: string | null
          user_id?: string
        }
        Relationships: []
      }
      training_courses: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          difficulty_level: string | null
          duration_hours: number | null
          enrollment_count: number | null
          id: string
          org_id: string
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_hours?: number | null
          enrollment_count?: number | null
          id?: string
          org_id: string
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_hours?: number | null
          enrollment_count?: number | null
          id?: string
          org_id?: string
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_courses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_courses_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      training_enrollments: {
        Row: {
          completed_at: string | null
          completion_certificate_url: string | null
          created_at: string | null
          current_module_id: string | null
          enrolled_at: string | null
          final_score: number | null
          id: string
          program_id: string
          progress_percentage: number | null
          started_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          completion_certificate_url?: string | null
          created_at?: string | null
          current_module_id?: string | null
          enrolled_at?: string | null
          final_score?: number | null
          id?: string
          program_id: string
          progress_percentage?: number | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completion_certificate_url?: string | null
          created_at?: string | null
          current_module_id?: string | null
          enrolled_at?: string | null
          final_score?: number | null
          id?: string
          program_id?: string
          progress_percentage?: number | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_enrollments_current_module_id_fkey"
            columns: ["current_module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_enrollments_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "training_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      training_modules: {
        Row: {
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          duration_minutes: number | null
          id: string
          is_required: boolean | null
          module_order: number | null
          program_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_required?: boolean | null
          module_order?: number | null
          program_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_required?: boolean | null
          module_order?: number | null
          program_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_modules_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "training_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      training_programs: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          difficulty_level: string | null
          duration_hours: number | null
          id: string
          name: string
          org_id: string
          prerequisites: string[] | null
          program_type: string | null
          required_roles: string[] | null
          status: string | null
          tags: string[] | null
          thumbnail_url: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_hours?: number | null
          id?: string
          name: string
          org_id: string
          prerequisites?: string[] | null
          program_type?: string | null
          required_roles?: string[] | null
          status?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_hours?: number | null
          id?: string
          name?: string
          org_id?: string
          prerequisites?: string[] | null
          program_type?: string | null
          required_roles?: string[] | null
          status?: string | null
          tags?: string[] | null
          thumbnail_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_programs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_programs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      training_progress: {
        Row: {
          attempts: number | null
          completed_at: string | null
          created_at: string | null
          enrollment_id: string
          id: string
          module_id: string
          score: number | null
          started_at: string | null
          status: string | null
          time_spent_minutes: number | null
          updated_at: string | null
        }
        Insert: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string | null
          enrollment_id: string
          id?: string
          module_id: string
          score?: number | null
          started_at?: string | null
          status?: string | null
          time_spent_minutes?: number | null
          updated_at?: string | null
        }
        Update: {
          attempts?: number | null
          completed_at?: string | null
          created_at?: string | null
          enrollment_id?: string
          id?: string
          module_id?: string
          score?: number | null
          started_at?: string | null
          status?: string | null
          time_spent_minutes?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "training_progress_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "training_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "training_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "training_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      translation_keys: {
        Row: {
          created_at: string | null
          created_by: string | null
          default_value: string | null
          description: string | null
          id: string
          is_active: boolean | null
          key_name: string
          namespace: string | null
          org_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          default_value?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          key_name: string
          namespace?: string | null
          org_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          default_value?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          key_name?: string
          namespace?: string | null
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "translation_keys_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "translation_keys_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      translations: {
        Row: {
          approved_by: string | null
          created_at: string | null
          created_by: string | null
          id: string
          is_approved: boolean | null
          key_id: string
          language_id: string
          updated_at: string | null
          value: string
        }
        Insert: {
          approved_by?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_approved?: boolean | null
          key_id: string
          language_id: string
          updated_at?: string | null
          value: string
        }
        Update: {
          approved_by?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_approved?: boolean | null
          key_id?: string
          language_id?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "translations_key_id_fkey"
            columns: ["key_id"]
            isOneToOne: false
            referencedRelation: "translation_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "translations_language_id_fkey"
            columns: ["language_id"]
            isOneToOne: false
            referencedRelation: "languages"
            referencedColumns: ["id"]
          },
        ]
      }
      trend_analysis: {
        Row: {
          created_at: string | null
          data_points: number
          id: string
          period_end: string
          period_start: string
          r_squared: number | null
          slope: number | null
          trend_direction: string | null
          trend_id: string
          trend_strength: number | null
        }
        Insert: {
          created_at?: string | null
          data_points: number
          id?: string
          period_end: string
          period_start: string
          r_squared?: number | null
          slope?: number | null
          trend_direction?: string | null
          trend_id: string
          trend_strength?: number | null
        }
        Update: {
          created_at?: string | null
          data_points?: number
          id?: string
          period_end?: string
          period_start?: string
          r_squared?: number | null
          slope?: number | null
          trend_direction?: string | null
          trend_id?: string
          trend_strength?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "trend_analysis_trend_id_fkey"
            columns: ["trend_id"]
            isOneToOne: false
            referencedRelation: "trend_definitions"
            referencedColumns: ["id"]
          },
        ]
      }
      trend_definitions: {
        Row: {
          calculation_method: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean | null
          metric_ids: string[]
          name: string
          org_id: string
          updated_at: string | null
        }
        Insert: {
          calculation_method?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          metric_ids: string[]
          name: string
          org_id: string
          updated_at?: string | null
        }
        Update: {
          calculation_method?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          metric_ids?: string[]
          name?: string
          org_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "trend_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trend_definitions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      trust_scores: {
        Row: {
          communication_score: number | null
          created_at: string | null
          expertise_score: number | null
          id: string
          last_calculated_at: string | null
          overall_score: number | null
          reliability_score: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          communication_score?: number | null
          created_at?: string | null
          expertise_score?: number | null
          id?: string
          last_calculated_at?: string | null
          overall_score?: number | null
          reliability_score?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          communication_score?: number | null
          created_at?: string | null
          expertise_score?: number | null
          id?: string
          last_calculated_at?: string | null
          overall_score?: number | null
          reliability_score?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tts_logs: {
        Row: {
          audio_url: string | null
          cost: number | null
          created_at: string | null
          created_by: string | null
          duration: number | null
          id: string
          language: string | null
          org_id: string
          provider: string | null
          text_content: string
          voice_id: string | null
        }
        Insert: {
          audio_url?: string | null
          cost?: number | null
          created_at?: string | null
          created_by?: string | null
          duration?: number | null
          id?: string
          language?: string | null
          org_id: string
          provider?: string | null
          text_content: string
          voice_id?: string | null
        }
        Update: {
          audio_url?: string | null
          cost?: number | null
          created_at?: string | null
          created_by?: string | null
          duration?: number | null
          id?: string
          language?: string | null
          org_id?: string
          provider?: string | null
          text_content?: string
          voice_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tts_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tts_logs_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          ada_flag: boolean | null
          building_id: string | null
          created_at: string | null
          floor: number | null
          floorplan_pdf_url: string | null
          handedness: string | null
          id: string
          move_in_date: string | null
          move_out_date: string | null
          notes: string | null
          status: string | null
          unit_number: string
          unit_type: string | null
          updated_at: string | null
        }
        Insert: {
          ada_flag?: boolean | null
          building_id?: string | null
          created_at?: string | null
          floor?: number | null
          floorplan_pdf_url?: string | null
          handedness?: string | null
          id?: string
          move_in_date?: string | null
          move_out_date?: string | null
          notes?: string | null
          status?: string | null
          unit_number: string
          unit_type?: string | null
          updated_at?: string | null
        }
        Update: {
          ada_flag?: boolean | null
          building_id?: string | null
          created_at?: string | null
          floor?: number | null
          floorplan_pdf_url?: string | null
          handedness?: string | null
          id?: string
          move_in_date?: string | null
          move_out_date?: string | null
          notes?: string | null
          status?: string | null
          unit_number?: string
          unit_type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "units_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          awarded_by: string | null
          badge_id: string
          created_at: string | null
          id: string
          is_featured: boolean | null
          reason: string | null
          user_id: string
        }
        Insert: {
          awarded_by?: string | null
          badge_id: string
          created_at?: string | null
          id?: string
          is_featured?: boolean | null
          reason?: string | null
          user_id: string
        }
        Update: {
          awarded_by?: string | null
          badge_id?: string
          created_at?: string | null
          id?: string
          is_featured?: boolean | null
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "reputation_badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_follows: {
        Row: {
          created_at: string | null
          follower_id: string
          following_id: string
          id: string
        }
        Insert: {
          created_at?: string | null
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string | null
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      user_groups: {
        Row: {
          avatar_url: string | null
          cover_image_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          group_type: string | null
          id: string
          join_policy: string | null
          member_count: number | null
          name: string
          org_id: string
          slug: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          group_type?: string | null
          id?: string
          join_policy?: string | null
          member_count?: number | null
          name: string
          org_id: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          group_type?: string | null
          id?: string
          join_policy?: string | null
          member_count?: number | null
          name?: string
          org_id?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_groups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_groups_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          dealer_type: string | null
          email: string
          expires_at: string | null
          id: string
          invited_by: string
          org_id: string | null
          org_type: string
          portal_role: string | null
          role: string
          token: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          dealer_type?: string | null
          email: string
          expires_at?: string | null
          id?: string
          invited_by: string
          org_id?: string | null
          org_type: string
          portal_role?: string | null
          role: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          dealer_type?: string | null
          email?: string
          expires_at?: string | null
          id?: string
          invited_by?: string
          org_id?: string | null
          org_type?: string
          portal_role?: string | null
          role?: string
          token?: string
        }
        Relationships: []
      }
      user_reputation: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          points: number
          reputation_type: string
          source_id: string | null
          source_type: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          points?: number
          reputation_type: string
          source_id?: string | null
          source_type?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          points?: number
          reputation_type?: string
          source_id?: string | null
          source_type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          avatar_url: string | null
          company_id: string | null
          created_at: string | null
          id: string
          name: string | null
          role: string | null
        }
        Insert: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string | null
          id: string
          name?: string | null
          role?: string | null
        }
        Update: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string | null
          id?: string
          name?: string | null
          role?: string | null
        }
        Relationships: []
      }
      vendor_contracts: {
        Row: {
          contract_name: string
          contract_number: string
          contract_type: string
          contract_value: number | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          description: string | null
          end_date: string
          id: string
          metadata: Json | null
          start_date: string
          status: string | null
          terms_and_conditions: string | null
          updated_at: string | null
          vendor_id: string
        }
        Insert: {
          contract_name: string
          contract_number: string
          contract_type: string
          contract_value?: number | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          end_date: string
          id?: string
          metadata?: Json | null
          start_date: string
          status?: string | null
          terms_and_conditions?: string | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          contract_name?: string
          contract_number?: string
          contract_type?: string
          contract_value?: number | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          description?: string | null
          end_date?: string
          id?: string
          metadata?: Json | null
          start_date?: string
          status?: string | null
          terms_and_conditions?: string | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_contracts_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendors: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          country: string | null
          created_at: string | null
          created_by: string | null
          id: string
          metadata: Json | null
          notes: string | null
          org_id: string
          postal_code: string | null
          state: string | null
          status: string | null
          tax_id: string | null
          updated_at: string | null
          vendor_code: string | null
          vendor_name: string
          vendor_type: string | null
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          metadata?: Json | null
          notes?: string | null
          org_id: string
          postal_code?: string | null
          state?: string | null
          status?: string | null
          tax_id?: string | null
          updated_at?: string | null
          vendor_code?: string | null
          vendor_name: string
          vendor_type?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          metadata?: Json | null
          notes?: string | null
          org_id?: string
          postal_code?: string | null
          state?: string | null
          status?: string | null
          tax_id?: string | null
          updated_at?: string | null
          vendor_code?: string | null
          vendor_name?: string
          vendor_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vendors_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendors_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      version_comparisons: {
        Row: {
          changes_count: number | null
          compared_at: string | null
          compared_by: string | null
          diff_summary: Json | null
          entity_id: string
          entity_type: string
          id: string
          source_version: number
          target_version: number
        }
        Insert: {
          changes_count?: number | null
          compared_at?: string | null
          compared_by?: string | null
          diff_summary?: Json | null
          entity_id: string
          entity_type: string
          id?: string
          source_version: number
          target_version: number
        }
        Update: {
          changes_count?: number | null
          compared_at?: string | null
          compared_by?: string | null
          diff_summary?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
          source_version?: number
          target_version?: number
        }
        Relationships: []
      }
      version_history: {
        Row: {
          change_summary: string | null
          change_type: string | null
          content: Json
          created_at: string | null
          created_by: string | null
          diff: Json | null
          entity_id: string
          entity_type: string
          id: string
          is_current: boolean | null
          is_published: boolean | null
          version_name: string | null
          version_number: number
        }
        Insert: {
          change_summary?: string | null
          change_type?: string | null
          content: Json
          created_at?: string | null
          created_by?: string | null
          diff?: Json | null
          entity_id: string
          entity_type: string
          id?: string
          is_current?: boolean | null
          is_published?: boolean | null
          version_name?: string | null
          version_number: number
        }
        Update: {
          change_summary?: string | null
          change_type?: string | null
          content?: Json
          created_at?: string | null
          created_by?: string | null
          diff?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
          is_current?: boolean | null
          is_published?: boolean | null
          version_name?: string | null
          version_number?: number
        }
        Relationships: []
      }
      voice_notes: {
        Row: {
          audio_url: string
          conversation_id: string | null
          created_at: string | null
          created_by: string | null
          duration: number | null
          file_size: number | null
          id: string
          message_id: string | null
          org_id: string
          title: string | null
          transcript: string | null
        }
        Insert: {
          audio_url: string
          conversation_id?: string | null
          created_at?: string | null
          created_by?: string | null
          duration?: number | null
          file_size?: number | null
          id?: string
          message_id?: string | null
          org_id: string
          title?: string | null
          transcript?: string | null
        }
        Update: {
          audio_url?: string
          conversation_id?: string | null
          created_at?: string | null
          created_by?: string | null
          duration?: number | null
          file_size?: number | null
          id?: string
          message_id?: string | null
          org_id?: string
          title?: string | null
          transcript?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_notes_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_notes_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voice_notes_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      warehouse_locations: {
        Row: {
          aisle: string | null
          bin: string | null
          created_at: string | null
          created_by: string | null
          current_capacity: number | null
          fulfillment_center_id: string
          id: string
          is_active: boolean | null
          is_restricted: boolean | null
          location_code: string
          location_name: string | null
          location_type: string | null
          max_capacity: number | null
          shelf: string | null
          updated_at: string | null
          zone: string | null
        }
        Insert: {
          aisle?: string | null
          bin?: string | null
          created_at?: string | null
          created_by?: string | null
          current_capacity?: number | null
          fulfillment_center_id: string
          id?: string
          is_active?: boolean | null
          is_restricted?: boolean | null
          location_code: string
          location_name?: string | null
          location_type?: string | null
          max_capacity?: number | null
          shelf?: string | null
          updated_at?: string | null
          zone?: string | null
        }
        Update: {
          aisle?: string | null
          bin?: string | null
          created_at?: string | null
          created_by?: string | null
          current_capacity?: number | null
          fulfillment_center_id?: string
          id?: string
          is_active?: boolean | null
          is_restricted?: boolean | null
          location_code?: string
          location_name?: string | null
          location_type?: string | null
          max_capacity?: number | null
          shelf?: string | null
          updated_at?: string | null
          zone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "warehouse_locations_fulfillment_center_id_fkey"
            columns: ["fulfillment_center_id"]
            isOneToOne: false
            referencedRelation: "fulfillment_centers"
            referencedColumns: ["id"]
          },
        ]
      }
      webhooks: {
        Row: {
          allowed_ips: string[] | null
          call_count: number | null
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          last_called_at: string | null
          max_payload_size: number | null
          method: string | null
          name: string
          org_id: string
          payload_validation: Json | null
          required_headers: Json | null
          requires_auth: boolean | null
          secret_token: string | null
          success_count: number | null
          updated_at: string | null
          url_path: string
          workflow_id: string | null
        }
        Insert: {
          allowed_ips?: string[] | null
          call_count?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          last_called_at?: string | null
          max_payload_size?: number | null
          method?: string | null
          name: string
          org_id: string
          payload_validation?: Json | null
          required_headers?: Json | null
          requires_auth?: boolean | null
          secret_token?: string | null
          success_count?: number | null
          updated_at?: string | null
          url_path: string
          workflow_id?: string | null
        }
        Update: {
          allowed_ips?: string[] | null
          call_count?: number | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          last_called_at?: string | null
          max_payload_size?: number | null
          method?: string | null
          name?: string
          org_id?: string
          payload_validation?: Json | null
          required_headers?: Json | null
          requires_auth?: boolean | null
          secret_token?: string | null
          success_count?: number | null
          updated_at?: string | null
          url_path?: string
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "webhooks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhooks_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "webhooks_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "automation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      wiki_namespaces: {
        Row: {
          allow_anonymous_edit: boolean | null
          created_at: string | null
          created_by: string | null
          description: string | null
          icon: string | null
          id: string
          is_public: boolean | null
          name: string
          org_id: string
          require_approval: boolean | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          allow_anonymous_edit?: boolean | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_public?: boolean | null
          name: string
          org_id: string
          require_approval?: boolean | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          allow_anonymous_edit?: boolean | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_public?: boolean | null
          name?: string
          org_id?: string
          require_approval?: boolean | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wiki_namespaces_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organization_overview"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wiki_namespaces_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      wiki_page_versions: {
        Row: {
          content: string
          created_at: string | null
          created_by: string | null
          edit_summary: string | null
          id: string
          page_id: string
          title: string
          version_number: number
        }
        Insert: {
          content: string
          created_at?: string | null
          created_by?: string | null
          edit_summary?: string | null
          id?: string
          page_id: string
          title: string
          version_number: number
        }
        Update: {
          content?: string
          created_at?: string | null
          created_by?: string | null
          edit_summary?: string | null
          id?: string
          page_id?: string
          title?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "wiki_page_versions_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "wiki_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      wiki_pages: {
        Row: {
          content: string
          content_type: string | null
          created_at: string | null
          created_by: string | null
          current_version: number | null
          edit_count: number | null
          id: string
          is_locked: boolean | null
          is_redirect: boolean | null
          namespace_id: string
          redirect_to: string | null
          slug: string
          summary: string | null
          title: string
          updated_at: string | null
          updated_by: string | null
          view_count: number | null
        }
        Insert: {
          content: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          current_version?: number | null
          edit_count?: number | null
          id?: string
          is_locked?: boolean | null
          is_redirect?: boolean | null
          namespace_id: string
          redirect_to?: string | null
          slug: string
          summary?: string | null
          title: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Update: {
          content?: string
          content_type?: string | null
          created_at?: string | null
          created_by?: string | null
          current_version?: number | null
          edit_count?: number | null
          id?: string
          is_locked?: boolean | null
          is_redirect?: boolean | null
          namespace_id?: string
          redirect_to?: string | null
          slug?: string
          summary?: string | null
          title?: string
          updated_at?: string | null
          updated_by?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "wiki_pages_namespace_id_fkey"
            columns: ["namespace_id"]
            isOneToOne: false
            referencedRelation: "wiki_namespaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wiki_pages_redirect_to_fkey"
            columns: ["redirect_to"]
            isOneToOne: false
            referencedRelation: "wiki_pages"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      organization_overview: {
        Row: {
          active_alerts: number | null
          created_at: string | null
          id: string | null
          name: string | null
          status: string | null
        }
        Insert: {
          active_alerts?: never
          created_at?: string | null
          id?: string | null
          name?: string | null
          status?: never
        }
        Update: {
          active_alerts?: never
          created_at?: string | null
          id?: string | null
          name?: string | null
          status?: never
        }
        Relationships: []
      }
      system_metrics: {
        Row: {
          calculated_at: string | null
          description: string | null
          metric_type: string | null
          value: string | null
        }
        Relationships: []
      }
      user_activity_summary: {
        Row: {}
        Relationships: []
      }
    }
    Functions: {
      accept_company_invitation: { Args: { p_token: string }; Returns: Json }
      custom_access_token_hook: { Args: { event: Json }; Returns: Json }
      get_dealer_id: { Args: never; Returns: string }
      get_dealer_id_for_user: { Args: never; Returns: string }
      get_dealer_role: {
        Args: never
        Returns: Database["public"]["Enums"]["dealer_role"]
      }
      get_member_role: { Args: { p_company_id: string }; Returns: string }
      get_user_company: { Args: never; Returns: string }
      get_user_dealer_id: { Args: { user_id: string }; Returns: string }
      get_user_dealer_type: { Args: never; Returns: string }
      get_user_role: {
        Args: never
        Returns:
          | "keyholder"
          | "admin"
          | "manager"
          | "member"
          | "viewer"
          | "designer"
          | "supplier"
          | "installer"
          | "ai_agent"
          | "ghost"
          | "script"
          | "webhook"
          | "system"
      }
      has_role_in_scope: {
        Args: {
          role_name_param: string
          scope_id_param?: string
          scope_type_param:
            | "global"
            | "company"
            | "app"
            | "project"
            | "dashboard"
            | "service"
            | "unit"
            | "team"
            | "folder"
            | "builder"
        }
        Returns: boolean
      }
      is_company_role: {
        Args: { p_company_id: string; p_min_role: string }
        Returns: boolean
      }
      is_gc_staff: { Args: never; Returns: boolean }
      is_gentry_admin: { Args: never; Returns: boolean }
      is_keyholder: { Args: never; Returns: boolean }
      is_platform_admin:
        | { Args: never; Returns: boolean }
        | { Args: { user_id: string }; Returns: boolean }
      match_documents: {
        Args: { filter?: Json; match_count?: number; query_embedding: string }
        Returns: {
          content: string
          id: number
          metadata: Json
          similarity: number
        }[]
      }
      mf_recalculate_financials: {
        Args: { p_project_id: string }
        Returns: undefined
      }
    }
    Enums: {
      asset_type:
        | "catalog"
        | "brochure"
        | "price_sheet"
        | "install_guide"
        | "spec_sheet"
        | "marketing_image"
        | "video"
        | "social_media_kit"
        | "display_template"
      booking_status:
        | "requested"
        | "confirmed"
        | "in_progress"
        | "completed"
        | "cancelled"
        | "no_show"
      booking_type:
        | "consultation"
        | "site_visit"
        | "install"
        | "delivery"
        | "design_review"
        | "measure"
        | "punch_list"
      dealer_order_status:
        | "draft"
        | "submitted"
        | "under_review"
        | "approved"
        | "processing"
        | "manufacturing"
        | "ready_to_ship"
        | "shipped"
        | "in_transit"
        | "delivered"
        | "completed"
        | "cancelled"
        | "returned"
      dealer_quote_status:
        | "draft"
        | "pending_review"
        | "sent_to_customer"
        | "accepted"
        | "rejected"
        | "expired"
        | "converted"
      dealer_role:
        | "owner"
        | "sales_rep"
        | "operations"
        | "accountant"
        | "installer"
      dealer_status:
        | "pending"
        | "approved"
        | "suspended"
        | "terminated"
        | "probation"
      dealer_tier: "bronze" | "silver" | "gold" | "platinum" | "elite"
      message_channel:
        | "project"
        | "order"
        | "support"
        | "general"
        | "announcement"
      message_priority: "low" | "normal" | "high" | "urgent"
      milestone_status:
        | "pending"
        | "in_progress"
        | "completed"
        | "blocked"
        | "skipped"
      product_category:
        | "base_cabinet"
        | "wall_cabinet"
        | "tall_cabinet"
        | "vanity"
        | "countertop"
        | "hardware"
        | "sink"
        | "accessory"
        | "flooring"
        | "backsplash"
      product_status: "active" | "draft" | "discontinued" | "out_of_stock"
      project_phase:
        | "planning"
        | "design"
        | "procurement"
        | "manufacturing"
        | "shipping"
        | "install"
        | "punch_list"
        | "closeout"
      property_type:
        | "apartment"
        | "condo"
        | "townhouse"
        | "senior_living"
        | "student_housing"
        | "mixed_use"
        | "government"
        | "single_family"
      rebate_type:
        | "volume"
        | "growth"
        | "promotional"
        | "loyalty"
        | "product_specific"
      shipment_type: "drop_ship" | "warehouse" | "will_call"
      subscription_status: "active" | "inactive" | "trial" | "cancelled"
      unit_reno_status:
        | "not_started"
        | "demo"
        | "rough_in"
        | "cabinets"
        | "countertops"
        | "finish"
        | "punch_list"
        | "complete"
        | "skipped"
      user_role:
        | "keyholder"
        | "admin_client"
        | "client"
        | "user"
        | "Wholesale_Dealer"
        | "Multifamily"
        | "GC_sales"
        | "GC_vendor"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      asset_type: [
        "catalog",
        "brochure",
        "price_sheet",
        "install_guide",
        "spec_sheet",
        "marketing_image",
        "video",
        "social_media_kit",
        "display_template",
      ],
      booking_status: [
        "requested",
        "confirmed",
        "in_progress",
        "completed",
        "cancelled",
        "no_show",
      ],
      booking_type: [
        "consultation",
        "site_visit",
        "install",
        "delivery",
        "design_review",
        "measure",
        "punch_list",
      ],
      dealer_order_status: [
        "draft",
        "submitted",
        "under_review",
        "approved",
        "processing",
        "manufacturing",
        "ready_to_ship",
        "shipped",
        "in_transit",
        "delivered",
        "completed",
        "cancelled",
        "returned",
      ],
      dealer_quote_status: [
        "draft",
        "pending_review",
        "sent_to_customer",
        "accepted",
        "rejected",
        "expired",
        "converted",
      ],
      dealer_role: [
        "owner",
        "sales_rep",
        "operations",
        "accountant",
        "installer",
      ],
      dealer_status: [
        "pending",
        "approved",
        "suspended",
        "terminated",
        "probation",
      ],
      dealer_tier: ["bronze", "silver", "gold", "platinum", "elite"],
      message_channel: [
        "project",
        "order",
        "support",
        "general",
        "announcement",
      ],
      message_priority: ["low", "normal", "high", "urgent"],
      milestone_status: [
        "pending",
        "in_progress",
        "completed",
        "blocked",
        "skipped",
      ],
      product_category: [
        "base_cabinet",
        "wall_cabinet",
        "tall_cabinet",
        "vanity",
        "countertop",
        "hardware",
        "sink",
        "accessory",
        "flooring",
        "backsplash",
      ],
      product_status: ["active", "draft", "discontinued", "out_of_stock"],
      project_phase: [
        "planning",
        "design",
        "procurement",
        "manufacturing",
        "shipping",
        "install",
        "punch_list",
        "closeout",
      ],
      property_type: [
        "apartment",
        "condo",
        "townhouse",
        "senior_living",
        "student_housing",
        "mixed_use",
        "government",
        "single_family",
      ],
      rebate_type: [
        "volume",
        "growth",
        "promotional",
        "loyalty",
        "product_specific",
      ],
      shipment_type: ["drop_ship", "warehouse", "will_call"],
      subscription_status: ["active", "inactive", "trial", "cancelled"],
      unit_reno_status: [
        "not_started",
        "demo",
        "rough_in",
        "cabinets",
        "countertops",
        "finish",
        "punch_list",
        "complete",
        "skipped",
      ],
      user_role: [
        "keyholder",
        "admin_client",
        "client",
        "user",
        "Wholesale_Dealer",
        "Multifamily",
        "GC_sales",
        "GC_vendor",
      ],
    },
  },
} as const
