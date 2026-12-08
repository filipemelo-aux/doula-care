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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_settings: {
        Row: {
          created_at: string
          id: string
          organization_id: string | null
          owner_id: string
          pix_beneficiary_name: string | null
          pix_key: string | null
          pix_key_type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id?: string | null
          owner_id: string
          pix_beneficiary_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string | null
          owner_id?: string
          pix_beneficiary_name?: string | null
          pix_key?: string | null
          pix_key_type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      agenda_reminder_settings: {
        Row: {
          birthday_advance_days: number[]
          birthday_enabled: boolean
          client_offsets_minutes: number[]
          client_reminders_enabled: boolean
          created_at: string
          doula_offsets_minutes: number[]
          doula_reminders_enabled: boolean
          notify_client_on_new_appointment: boolean
          notify_on_appointment_request: boolean
          organization_id: string
          personal_reminders_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          birthday_advance_days?: number[]
          birthday_enabled?: boolean
          client_offsets_minutes?: number[]
          client_reminders_enabled?: boolean
          created_at?: string
          doula_offsets_minutes?: number[]
          doula_reminders_enabled?: boolean
          notify_client_on_new_appointment?: boolean
          notify_on_appointment_request?: boolean
          organization_id: string
          personal_reminders_enabled?: boolean
          updated_at?: string
        }
        Update: {
          birthday_advance_days?: number[]
          birthday_enabled?: boolean
          client_offsets_minutes?: number[]
          client_reminders_enabled?: boolean
          created_at?: string
          doula_offsets_minutes?: number[]
          doula_reminders_enabled?: boolean
          notify_client_on_new_appointment?: boolean
          notify_on_appointment_request?: boolean
          organization_id?: string
          personal_reminders_enabled?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agenda_reminder_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_reminder_log: {
        Row: {
          appointment_id: string
          audience: string
          id: string
          offset_minutes: number
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id: string
          audience: string
          id?: string
          offset_minutes: number
          sent_at?: string
        }
        Update: {
          appointment_id?: string
          audience?: string
          id?: string
          offset_minutes?: number
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_reminder_log_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      appointment_requests: {
        Row: {
          address: string | null
          admin_notes: string | null
          client_id: string
          consultation_name: string | null
          consultation_sequence: number | null
          created_at: string
          id: string
          organization_id: string | null
          reason: string | null
          requested_date: string
          requested_time: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          admin_notes?: string | null
          client_id: string
          consultation_name?: string | null
          consultation_sequence?: number | null
          created_at?: string
          id?: string
          organization_id?: string | null
          reason?: string | null
          requested_date: string
          requested_time: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          admin_notes?: string | null
          client_id?: string
          consultation_name?: string | null
          consultation_sequence?: number | null
          created_at?: string
          id?: string
          organization_id?: string | null
          reason?: string | null
          requested_date?: string
          requested_time?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointment_requests_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointment_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      appointments: {
        Row: {
          address: string | null
          client_id: string | null
          completed_at: string | null
          completion_notes: string | null
          created_at: string
          id: string
          kind: string
          notes: string | null
          organization_id: string | null
          owner_id: string | null
          reminder_1h_sent: boolean
          reminder_24h_sent: boolean
          scheduled_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          client_id?: string | null
          completed_at?: string | null
          completion_notes?: string | null
          created_at?: string
          id?: string
          kind?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          reminder_1h_sent?: boolean
          reminder_24h_sent?: boolean
          scheduled_at: string
          title: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          client_id?: string | null
          completed_at?: string | null
          completion_notes?: string | null
          created_at?: string
          id?: string
          kind?: string
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          reminder_1h_sent?: boolean
          reminder_24h_sent?: boolean
          scheduled_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      association_submissions: {
        Row: {
          association_name: string
          created_at: string
          doulas: NonNullable<Json>
          id: string
          president_name: string
          president_phone: string | null
        }
        ComputedFields: never
        Insert: {
          association_name: string
          created_at?: string
          doulas?: NonNullable<Json>
          id?: string
          president_name: string
          president_phone?: string | null
        }
        Update: {
          association_name?: string
          created_at?: string
          doulas?: NonNullable<Json>
          id?: string
          president_name?: string
          president_phone?: string | null
        }
        Relationships: []
      }
      calendar_day_labels: {
        Row: {
          created_at: string
          day: string
          id: string
          label_id: string
          note: string | null
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day: string
          id?: string
          label_id: string
          note?: string | null
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day?: string
          id?: string
          label_id?: string
          note?: string | null
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_day_labels_label_id_fkey"
            columns: ["label_id"]
            isOneToOne: false
            referencedRelation: "calendar_labels"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_labels: {
        Row: {
          color: string
          created_at: string
          id: string
          name: string
          organization_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          name: string
          organization_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      client_contracts: {
        Row: {
          client_id: string
          content: string
          created_at: string
          file_url: string | null
          id: string
          organization_id: string | null
          signature_data: string | null
          signature_type: string | null
          signed_at: string | null
          signer_ip: string | null
          signer_name: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content: string
          created_at?: string
          file_url?: string | null
          id?: string
          organization_id?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          file_url?: string | null
          id?: string
          organization_id?: string | null
          signature_data?: string | null
          signature_type?: string | null
          signed_at?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_contracts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notifications: {
        Row: {
          attachment_type: string | null
          attachment_url: string | null
          client_id: string
          created_at: string
          id: string
          message: string
          organization_id: string | null
          read: boolean | null
          read_by_client: boolean | null
          title: string
        }
        ComputedFields: never
        Insert: {
          attachment_type?: string | null
          attachment_url?: string | null
          client_id: string
          created_at?: string
          id?: string
          message: string
          organization_id?: string | null
          read?: boolean | null
          read_by_client?: boolean | null
          title: string
        }
        Update: {
          attachment_type?: string | null
          attachment_url?: string | null
          client_id?: string
          created_at?: string
          id?: string
          message?: string
          organization_id?: string | null
          read?: boolean | null
          read_by_client?: boolean | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_notifications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_notifications_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          alergias: string | null
          avatar_url: string | null
          baby_names: string[] | null
          birth_date: string | null
          birth_height: number | null
          birth_location: string | null
          birth_occurred: boolean | null
          birth_time: string | null
          birth_type: Database["public"]["Enums"]["birth_type"] | null
          birth_weight: number | null
          cirurgias_anteriores: string | null
          city: string | null
          comorbidades: string | null
          companion_name: string | null
          companion_phone: string | null
          cpf: string | null
          created_at: string
          custom_status: string | null
          date_of_birth: string | null
          dpp: string | null
          filhos_cesarea: Json | null
          first_login: boolean | null
          fotografa_name: string | null
          fotografa_phone: string | null
          full_name: string
          has_fotografa: boolean | null
          has_pets: boolean | null
          historico_saude: string | null
          historico_saude_familiar: string | null
          id: string
          instagram_acompanhante: string | null
          instagram_gestante: string | null
          is_visitor: boolean
          labor_started_at: string | null
          labor_started_by: string | null
          neighborhood: string | null
          notes: string | null
          number: string | null
          organization_id: string | null
          owner_id: string | null
          partos_anteriores: Json | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          payment_status: Database["public"]["Enums"]["payment_status"]
          personalidade: string | null
          pets_names: string | null
          phone: string
          plan: Database["public"]["Enums"]["plan_type"]
          plan_setting_id: string | null
          plan_value: number | null
          preferred_name: string | null
          pregnancy_weeks: number | null
          pregnancy_weeks_set_at: string | null
          prenatal_high_risk: boolean | null
          prenatal_team: Json | null
          prenatal_type: string | null
          profissao: string | null
          religiao: string | null
          restricao_aromaterapia: string | null
          restricoes_alimentares: string | null
          restricoes_assistencia: Json | null
          share_diary_with_doula: boolean
          state: string | null
          status: Database["public"]["Enums"]["client_status"]
          street: string | null
          tipo_sanguineo: string | null
          updated_at: string
          user_id: string | null
          visitor_latitude: number | null
          visitor_longitude: number | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          alergias?: string | null
          avatar_url?: string | null
          baby_names?: string[] | null
          birth_date?: string | null
          birth_height?: number | null
          birth_location?: string | null
          birth_occurred?: boolean | null
          birth_time?: string | null
          birth_type?: Database["public"]["Enums"]["birth_type"] | null
          birth_weight?: number | null
          cirurgias_anteriores?: string | null
          city?: string | null
          comorbidades?: string | null
          companion_name?: string | null
          companion_phone?: string | null
          cpf?: string | null
          created_at?: string
          custom_status?: string | null
          date_of_birth?: string | null
          dpp?: string | null
          filhos_cesarea?: Json | null
          first_login?: boolean | null
          fotografa_name?: string | null
          fotografa_phone?: string | null
          full_name: string
          has_fotografa?: boolean | null
          has_pets?: boolean | null
          historico_saude?: string | null
          historico_saude_familiar?: string | null
          id?: string
          instagram_acompanhante?: string | null
          instagram_gestante?: string | null
          is_visitor?: boolean
          labor_started_at?: string | null
          labor_started_by?: string | null
          neighborhood?: string | null
          notes?: string | null
          number?: string | null
          organization_id?: string | null
          owner_id?: string | null
          partos_anteriores?: Json | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          payment_status?: Database["public"]["Enums"]["payment_status"]
          personalidade?: string | null
          pets_names?: string | null
          phone: string
          plan?: Database["public"]["Enums"]["plan_type"]
          plan_setting_id?: string | null
          plan_value?: number | null
          preferred_name?: string | null
          pregnancy_weeks?: number | null
          pregnancy_weeks_set_at?: string | null
          prenatal_high_risk?: boolean | null
          prenatal_team?: Json | null
          prenatal_type?: string | null
          profissao?: string | null
          religiao?: string | null
          restricao_aromaterapia?: string | null
          restricoes_alimentares?: string | null
          restricoes_assistencia?: Json | null
          share_diary_with_doula?: boolean
          state?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          street?: string | null
          tipo_sanguineo?: string | null
          updated_at?: string
          user_id?: string | null
          visitor_latitude?: number | null
          visitor_longitude?: number | null
          zip_code?: string | null
        }
        Update: {
          alergias?: string | null
          avatar_url?: string | null
          baby_names?: string[] | null
          birth_date?: string | null
          birth_height?: number | null
          birth_location?: string | null
          birth_occurred?: boolean | null
          birth_time?: string | null
          birth_type?: Database["public"]["Enums"]["birth_type"] | null
          birth_weight?: number | null
          cirurgias_anteriores?: string | null
          city?: string | null
          comorbidades?: string | null
          companion_name?: string | null
          companion_phone?: string | null
          cpf?: string | null
          created_at?: string
          custom_status?: string | null
          date_of_birth?: string | null
          dpp?: string | null
          filhos_cesarea?: Json | null
          first_login?: boolean | null
          fotografa_name?: string | null
          fotografa_phone?: string | null
          full_name?: string
          has_fotografa?: boolean | null
          has_pets?: boolean | null
          historico_saude?: string | null
          historico_saude_familiar?: string | null
          id?: string
          instagram_acompanhante?: string | null
          instagram_gestante?: string | null
          is_visitor?: boolean
          labor_started_at?: string | null
          labor_started_by?: string | null
          neighborhood?: string | null
          notes?: string | null
          number?: string | null
          organization_id?: string | null
          owner_id?: string | null
          partos_anteriores?: Json | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          payment_status?: Database["public"]["Enums"]["payment_status"]
          personalidade?: string | null
          pets_names?: string | null
          phone?: string
          plan?: Database["public"]["Enums"]["plan_type"]
          plan_setting_id?: string | null
          plan_value?: number | null
          preferred_name?: string | null
          pregnancy_weeks?: number | null
          pregnancy_weeks_set_at?: string | null
          prenatal_high_risk?: boolean | null
          prenatal_team?: Json | null
          prenatal_type?: string | null
          profissao?: string | null
          religiao?: string | null
          restricao_aromaterapia?: string | null
          restricoes_alimentares?: string | null
          restricoes_assistencia?: Json | null
          share_diary_with_doula?: boolean
          state?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          street?: string | null
          tipo_sanguineo?: string | null
          updated_at?: string
          user_id?: string | null
          visitor_latitude?: number | null
          visitor_longitude?: number | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clients_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clients_plan_setting_id_fkey"
            columns: ["plan_setting_id"]
            isOneToOne: false
            referencedRelation: "plan_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      contractions: {
        Row: {
          client_id: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          organization_id: string | null
          read_by_admin: boolean
          started_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          organization_id?: string | null
          read_by_admin?: boolean
          started_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          organization_id?: string | null
          read_by_admin?: boolean
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contractions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contractions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_services: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_active: boolean
          name: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          organization_id: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_services_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      doula_availability: {
        Row: {
          available_date: string
          created_at: string
          end_time: string
          id: string
          organization_id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          available_date: string
          created_at?: string
          end_time: string
          id?: string
          organization_id: string
          start_time: string
        }
        Update: {
          available_date?: string
          created_at?: string
          end_time?: string
          id?: string
          organization_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "doula_availability_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      doula_match_requests: {
        Row: {
          created_at: string
          id: string
          message: string | null
          organization_id: string
          plan_name: string | null
          plan_setting_id: string | null
          plan_value: number | null
          responded_at: string | null
          responded_by: string | null
          response_notes: string | null
          status: string
          updated_at: string
          visitor_client_id: string
          visitor_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message?: string | null
          organization_id: string
          plan_name?: string | null
          plan_setting_id?: string | null
          plan_value?: number | null
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          status?: string
          updated_at?: string
          visitor_client_id: string
          visitor_user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string | null
          organization_id?: string
          plan_name?: string | null
          plan_setting_id?: string | null
          plan_value?: number | null
          responded_at?: string | null
          responded_by?: string | null
          response_notes?: string | null
          status?: string
          updated_at?: string
          visitor_client_id?: string
          visitor_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "doula_match_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doula_match_requests_plan_setting_id_fkey"
            columns: ["plan_setting_id"]
            isOneToOne: false
            referencedRelation: "plan_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doula_match_requests_visitor_client_id_fkey"
            columns: ["visitor_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      doula_personal_data: {
        Row: {
          birth_date: string | null
          cpf: string | null
          created_at: string
          id: string
          organization_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          cpf?: string | null
          created_at?: string
          id?: string
          organization_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          birth_date?: string | null
          cpf?: string | null
          created_at?: string
          id?: string
          organization_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "doula_personal_data_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      followup_sessions: {
        Row: {
          appointment_id: string | null
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          organization_id: string
          performed_at: string | null
          sequence: number | null
          service_name: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id: string
          performed_at?: string | null
          sequence?: number | null
          service_name: string
          status?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id?: string
          performed_at?: string | null
          sequence?: number | null
          service_name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "followup_sessions_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followup_sessions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followup_sessions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      forum_comments: {
        Row: {
          author_id: string
          content: string
          created_at: string
          id: string
          is_anonymous: boolean
          is_hidden: boolean
          post_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          is_hidden?: boolean
          post_id: string
          updated_at?: string
        }
        Update: {
          author_id?: string
          content?: string
          created_at?: string
          id?: string
          is_anonymous?: boolean
          is_hidden?: boolean
          post_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          audience: string
          author_id: string
          category_id: string
          content: string
          created_at: string
          id: string
          image_url: string | null
          is_anonymous: boolean
          is_hidden: boolean
          is_pinned: boolean
          is_system_post: boolean
          organization_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string
          author_id: string
          category_id: string
          content: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_anonymous?: boolean
          is_hidden?: boolean
          is_pinned?: boolean
          is_system_post?: boolean
          organization_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          author_id?: string
          category_id?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_anonymous?: boolean
          is_hidden?: boolean
          is_pinned?: boolean
          is_system_post?: boolean
          organization_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "forum_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_posts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_reactions: {
        Row: {
          comment_id: string | null
          created_at: string
          id: string
          post_id: string | null
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          created_at?: string
          id?: string
          post_id?: string | null
          reaction_type?: string
          user_id: string
        }
        Update: {
          comment_id?: string | null
          created_at?: string
          id?: string
          post_id?: string | null
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_reactions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "forum_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      in_app_announcements: {
        Row: {
          broadcast_id: string
          created_at: string
          id: string
          message: string
          organization_id: string | null
          read_at: string | null
          target_device: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          broadcast_id: string
          created_at?: string
          id?: string
          message: string
          organization_id?: string | null
          read_at?: string | null
          target_device?: string
          title: string
          user_id: string
        }
        Update: {
          broadcast_id?: string
          created_at?: string
          id?: string
          message?: string
          organization_id?: string | null
          read_at?: string | null
          target_device?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      moderator_payment_requests: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          id: string
          moderator_id: string
          notes: string | null
          organization_id: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_id: string
          created_at?: string
          id?: string
          moderator_id: string
          notes?: string | null
          organization_id: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          id?: string
          moderator_id?: string
          notes?: string | null
          organization_id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Relationships: []
      }
      notification_seen: {
        Row: {
          created_at: string
          id: string
          section: string
          seen_at: string
          storage_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          section: string
          seen_at?: string
          storage_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          section?: string
          seen_at?: string
          storage_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      org_access_log: {
        Row: {
          accessed_at: string
          action: string
          app_version: string | null
          id: string
          organization_id: string
          platform: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accessed_at?: string
          action?: string
          app_version?: string | null
          id?: string
          organization_id: string
          platform?: string | null
          user_id: string
        }
        Update: {
          accessed_at?: string
          action?: string
          app_version?: string | null
          id?: string
          organization_id?: string
          platform?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_access_log_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_billing: {
        Row: {
          amount: number
          billing_cycle: string
          created_at: string
          due_date: string | null
          id: string
          notes: string | null
          notify_on_create: boolean
          organization_id: string
          paid_at: string | null
          payment_method: string | null
          reference_month: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_cycle: string
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          notify_on_create?: boolean
          organization_id: string
          paid_at?: string | null
          payment_method?: string | null
          reference_month: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          billing_cycle?: string
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          notify_on_create?: boolean
          organization_id?: string
          paid_at?: string | null
          payment_method?: string | null
          reference_month?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_billing_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_notifications: {
        Row: {
          billing_id: string | null
          created_at: string
          id: string
          message: string
          organization_id: string
          read: boolean
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          billing_id?: string | null
          created_at?: string
          id?: string
          message: string
          organization_id: string
          read?: boolean
          title: string
          type?: string
        }
        Update: {
          billing_id?: string | null
          created_at?: string
          id?: string
          message?: string
          organization_id?: string
          read?: boolean
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_notifications_billing_id_fkey"
            columns: ["billing_id"]
            isOneToOne: false
            referencedRelation: "org_billing"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "org_notifications_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      org_promotions: {
        Row: {
          bonus_choice: string | null
          bonus_chosen_at: string | null
          bonus_ends_at: string | null
          bonus_started_at: string | null
          chosen_plan: string | null
          created_at: string
          id: string
          organization_id: string
          promotion_type: string
          status: string
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bonus_choice?: string | null
          bonus_chosen_at?: string | null
          bonus_ends_at?: string | null
          bonus_started_at?: string | null
          chosen_plan?: string | null
          created_at?: string
          id?: string
          organization_id: string
          promotion_type?: string
          status?: string
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
        }
        Update: {
          bonus_choice?: string | null
          bonus_chosen_at?: string | null
          bonus_ends_at?: string | null
          bonus_started_at?: string | null
          chosen_plan?: string | null
          created_at?: string
          id?: string
          organization_id?: string
          promotion_type?: string
          status?: string
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "org_promotions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          accepts_new_clients: boolean
          billing_cycle: string | null
          bio: string | null
          city: string | null
          created_at: string
          doula_training: string | null
          id: string
          instagram: string | null
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          name: string
          neighborhood: string | null
          next_billing_date: string | null
          nome_exibicao: string | null
          plan: Database["public"]["Enums"]["org_plan"]
          postal_code: string | null
          practice_since: number | null
          primary_color: string | null
          responsible_email: string
          secondary_color: string | null
          service_areas: string[] | null
          state: string | null
          status: Database["public"]["Enums"]["org_status"]
          street: string | null
          street_number: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          accepts_new_clients?: boolean
          billing_cycle?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          doula_training?: string | null
          id?: string
          instagram?: string | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name: string
          neighborhood?: string | null
          next_billing_date?: string | null
          nome_exibicao?: string | null
          plan?: Database["public"]["Enums"]["org_plan"]
          postal_code?: string | null
          practice_since?: number | null
          primary_color?: string | null
          responsible_email: string
          secondary_color?: string | null
          service_areas?: string[] | null
          state?: string | null
          status?: Database["public"]["Enums"]["org_status"]
          street?: string | null
          street_number?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          accepts_new_clients?: boolean
          billing_cycle?: string | null
          bio?: string | null
          city?: string | null
          created_at?: string
          doula_training?: string | null
          id?: string
          instagram?: string | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          name?: string
          neighborhood?: string | null
          next_billing_date?: string | null
          nome_exibicao?: string | null
          plan?: Database["public"]["Enums"]["org_plan"]
          postal_code?: string | null
          practice_since?: number | null
          primary_color?: string | null
          responsible_email?: string
          secondary_color?: string | null
          service_areas?: string[] | null
          state?: string | null
          status?: Database["public"]["Enums"]["org_status"]
          street?: string | null
          street_number?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          amount_paid: number
          client_id: string
          created_at: string
          due_date: string | null
          id: string
          installment_number: number
          notes: string | null
          organization_id: string | null
          owner_id: string | null
          paid_at: string | null
          payment_method: string | null
          status: string
          total_installments: number
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_paid?: number
          client_id: string
          created_at?: string
          due_date?: string | null
          id?: string
          installment_number?: number
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          total_installments?: number
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          amount_paid?: number
          client_id?: string
          created_at?: string
          due_date?: string | null
          id?: string
          installment_number?: number
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          total_installments?: number
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_consultations: {
        Row: {
          created_at: string
          id: string
          modality: string
          name: string
          organization_id: string
          plan_setting_id: string
          quantity: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          modality?: string
          name: string
          organization_id: string
          plan_setting_id: string
          quantity?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          modality?: string
          name?: string
          organization_id?: string
          plan_setting_id?: string
          quantity?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_consultations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_consultations_plan_setting_id_fkey"
            columns: ["plan_setting_id"]
            isOneToOne: false
            referencedRelation: "plan_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_payments: {
        Row: {
          amount: number
          billing_type: string
          created_at: string
          gateway: string
          gateway_payment_id: string | null
          id: string
          order_nsu: string
          plan_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_type: string
          created_at?: string
          gateway?: string
          gateway_payment_id?: string | null
          id?: string
          order_nsu: string
          plan_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          billing_type?: string
          created_at?: string
          gateway?: string
          gateway_payment_id?: string | null
          id?: string
          order_nsu?: string
          plan_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plan_limits"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_pix_payments: {
        Row: {
          amount: number
          billing_type: string
          created_at: string
          declared_at: string
          id: string
          organization_id: string | null
          plan_id: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          billing_type: string
          created_at?: string
          declared_at?: string
          id?: string
          organization_id?: string | null
          plan_id: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          billing_type?: string
          created_at?: string
          declared_at?: string
          id?: string
          organization_id?: string | null
          plan_id?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_pix_payments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_pix_payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plan_limits"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_settings: {
        Row: {
          created_at: string
          default_value: number
          description: string | null
          features: string[] | null
          id: string
          is_active: boolean
          name: string
          organization_id: string | null
          owner_id: string | null
          plan_type: Database["public"]["Enums"]["plan_type"]
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_value?: number
          description?: string | null
          features?: string[] | null
          id?: string
          is_active?: boolean
          name: string
          organization_id?: string | null
          owner_id?: string | null
          plan_type: Database["public"]["Enums"]["plan_type"]
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          default_value?: number
          description?: string | null
          features?: string[] | null
          id?: string
          is_active?: boolean
          name?: string
          organization_id?: string | null
          owner_id?: string | null
          plan_type?: Database["public"]["Enums"]["plan_type"]
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_settings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_store_products: {
        Row: {
          active: boolean
          billing_period: string
          created_at: string
          id: string
          plan_id: string
          platform: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          billing_period: string
          created_at?: string
          id?: string
          plan_id: string
          platform: string
          product_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          billing_period?: string
          created_at?: string
          id?: string
          plan_id?: string
          platform?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_store_products_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plan_limits"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_plan_limits: {
        Row: {
          agenda: boolean
          clients: boolean
          created_at: string
          expenses: boolean
          export_reports: boolean
          financial: boolean
          id: string
          is_free: boolean
          max_clients: number | null
          max_collaborators: number
          messages: boolean
          multi_collaborators: boolean
          name: string
          notifications: boolean
          plan: string
          price_monthly: number
          price_yearly: number
          push_notifications: boolean
          reports: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agenda?: boolean
          clients?: boolean
          created_at?: string
          expenses?: boolean
          export_reports?: boolean
          financial?: boolean
          id?: string
          is_free?: boolean
          max_clients?: number | null
          max_collaborators?: number
          messages?: boolean
          multi_collaborators?: boolean
          name?: string
          notifications?: boolean
          plan: string
          price_monthly?: number
          price_yearly?: number
          push_notifications?: boolean
          reports?: boolean
          updated_at?: string
        }
        Update: {
          agenda?: boolean
          clients?: boolean
          created_at?: string
          expenses?: boolean
          export_reports?: boolean
          financial?: boolean
          id?: string
          is_free?: boolean
          max_clients?: number | null
          max_collaborators?: number
          messages?: boolean
          multi_collaborators?: boolean
          name?: string
          notifications?: boolean
          plan?: string
          price_monthly?: number
          price_yearly?: number
          push_notifications?: boolean
          reports?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      platform_plan_pricing: {
        Row: {
          billing_cycle: string
          created_at: string
          id: string
          is_active: boolean
          plan: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_cycle: string
          created_at?: string
          id?: string
          is_active?: boolean
          plan: string
          price?: number
          updated_at?: string
        }
        Update: {
          billing_cycle?: string
          created_at?: string
          id?: string
          is_active?: boolean
          plan?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      pregnancy_diary: {
        Row: {
          client_id: string
          content: string
          created_at: string
          emotion: string | null
          id: string
          observations: string | null
          organization_id: string | null
          read_by_admin: boolean
          symptoms: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content: string
          created_at?: string
          emotion?: string | null
          id?: string
          observations?: string | null
          organization_id?: string | null
          read_by_admin?: boolean
          symptoms?: string[] | null
          updated_at?: string
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          emotion?: string | null
          id?: string
          observations?: string | null
          organization_id?: string | null
          read_by_admin?: boolean
          symptoms?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pregnancy_diary_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pregnancy_diary_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          lgpd_consent_at: string | null
          lgpd_consent_version: string | null
          must_change_password: boolean
          organization_id: string | null
          profile_completed_at: string | null
          updated_at: string
          user_id: string
          welcome_seen: boolean
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          lgpd_consent_at?: string | null
          lgpd_consent_version?: string | null
          must_change_password?: boolean
          organization_id?: string | null
          profile_completed_at?: string | null
          updated_at?: string
          user_id: string
          welcome_seen?: boolean
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          lgpd_consent_at?: string | null
          lgpd_consent_version?: string | null
          must_change_password?: boolean
          organization_id?: string | null
          profile_completed_at?: string | null
          updated_at?: string
          user_id?: string
          welcome_seen?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_type: string | null
          endpoint: string
          id: string
          p256dh: string
          token_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          device_type?: string | null
          endpoint: string
          id?: string
          p256dh: string
          token_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          device_type?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          token_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      service_records: {
        Row: {
          amount: number
          appointment_id: string | null
          client_id: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          organization_id: string | null
          service_date: string
          service_name: string
          status: string
          transaction_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          appointment_id?: string | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          service_date?: string
          service_name: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          appointment_id?: string | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          organization_id?: string | null
          service_date?: string
          service_name?: string
          status?: string
          transaction_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_records_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_records_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_records_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_records_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      service_requests: {
        Row: {
          budget_sent_at: string | null
          budget_value: number | null
          client_id: string
          completed_at: string | null
          created_at: string
          id: string
          organization_id: string | null
          preferred_date: string | null
          rating: number | null
          rating_comment: string | null
          rating_photos: string[] | null
          responded_at: string | null
          scheduled_date: string | null
          service_type: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget_sent_at?: string | null
          budget_value?: number | null
          client_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          organization_id?: string | null
          preferred_date?: string | null
          rating?: number | null
          rating_comment?: string | null
          rating_photos?: string[] | null
          responded_at?: string | null
          scheduled_date?: string | null
          service_type: string
          status?: string
          updated_at?: string
        }
        Update: {
          budget_sent_at?: string | null
          budget_value?: number | null
          client_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          organization_id?: string | null
          preferred_date?: string | null
          rating?: number | null
          rating_comment?: string | null
          rating_photos?: string[] | null
          responded_at?: string | null
          scheduled_date?: string | null
          service_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_coupons: {
        Row: {
          billing_period: string
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          discount_amount: number | null
          discount_percent: number | null
          discount_type: string
          duration: string
          expires_at: string | null
          id: string
          is_active: boolean
          organization_id: string | null
          plan_id: string | null
          platform: string
          redeemed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_period?: string
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          discount_type?: string
          duration?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          organization_id?: string | null
          plan_id?: string | null
          platform?: string
          redeemed_at?: string | null
          updated_at?: string
        }
        Update: {
          billing_period?: string
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_amount?: number | null
          discount_percent?: number | null
          discount_type?: string
          duration?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          organization_id?: string | null
          plan_id?: string | null
          platform?: string
          redeemed_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_coupons_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscription_coupons_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plan_limits"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          platform: string
          product_id: string | null
          raw_payload: Json | null
          subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          platform: string
          product_id?: string | null
          raw_payload?: Json | null
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          platform?: string
          product_id?: string | null
          raw_payload?: Json | null
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_events_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          auto_renew: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          original_transaction_id: string | null
          plan_id: string
          platform: string | null
          product_id: string | null
          purchase_token: string | null
          status: string
          store_subscription_id: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_renew?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          original_transaction_id?: string | null
          plan_id: string
          platform?: string | null
          product_id?: string | null
          purchase_token?: string | null
          status?: string
          store_subscription_id?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_renew?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          original_transaction_id?: string | null
          plan_id?: string
          platform?: string | null
          product_id?: string | null
          purchase_token?: string | null
          status?: string
          store_subscription_id?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "platform_plan_limits"
            referencedColumns: ["id"]
          },
        ]
      }
      system_config: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      team_member_permissions: {
        Row: {
          allowed_paths: string[]
          created_at: string
          id: string
          organization_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed_paths?: string[]
          created_at?: string
          id?: string
          organization_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          allowed_paths?: string[]
          created_at?: string
          id?: string
          organization_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_member_permissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          amount_received: number | null
          client_id: string | null
          created_at: string
          current_installment: number | null
          date: string
          description: string
          expense_category:
            | Database["public"]["Enums"]["expense_category"]
            | null
          expense_type: Database["public"]["Enums"]["expense_type"] | null
          id: string
          installment_value: number | null
          installments: number | null
          is_auto_generated: boolean | null
          notes: string | null
          organization_id: string | null
          owner_id: string | null
          payment_method:
            | Database["public"]["Enums"]["transaction_payment_method"]
            | null
          plan_id: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          amount_received?: number | null
          client_id?: string | null
          created_at?: string
          current_installment?: number | null
          date?: string
          description: string
          expense_category?:
            | Database["public"]["Enums"]["expense_category"]
            | null
          expense_type?: Database["public"]["Enums"]["expense_type"] | null
          id?: string
          installment_value?: number | null
          installments?: number | null
          is_auto_generated?: boolean | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          payment_method?:
            | Database["public"]["Enums"]["transaction_payment_method"]
            | null
          plan_id?: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
        }
        Update: {
          amount?: number
          amount_received?: number | null
          client_id?: string | null
          created_at?: string
          current_installment?: number | null
          date?: string
          description?: string
          expense_category?:
            | Database["public"]["Enums"]["expense_category"]
            | null
          expense_type?: Database["public"]["Enums"]["expense_type"] | null
          id?: string
          installment_value?: number | null
          installments?: number | null
          is_auto_generated?: boolean | null
          notes?: string | null
          organization_id?: string | null
          owner_id?: string | null
          payment_method?:
            | Database["public"]["Enums"]["transaction_payment_method"]
            | null
          plan_id?: string | null
          type?: Database["public"]["Enums"]["transaction_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plan_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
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
      approve_doula_match_request: {
        Args: { p_notes?: string; p_request_id: string }
        Returns: undefined
      }
      client_shares_diary: { Args: { _client_id: string }; Returns: boolean }
      create_doula_match_request: {
        Args: {
          p_message?: string
          p_organization_id: string
          p_plan_setting_id: string
        }
        Returns: string
      }
      get_forum_author_name: {
        Args: { p_author_id: string; p_is_anonymous: boolean }
        Returns: string
      }
      get_forum_author_profiles: {
        Args: { p_user_ids: string[] }
        Returns: {
          avatar_url: string
          display_name: string
          is_doula: boolean
          user_id: string
        }[]
      }
      get_master_super_admin_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_moderation_contracts: {
        Args: { p_org_id: string }
        Returns: {
          client_id: string
          client_name: string
          created_at: string
          id: string
          signed_at: string
          status: string
          title: string
        }[]
      }
      get_moderation_diary: {
        Args: { p_org_id: string }
        Returns: {
          client_id: string
          client_name: string
          content: string
          created_at: string
          emotion: string
          id: string
          symptoms: string[]
        }[]
      }
      get_moderation_messages: {
        Args: { p_org_id: string }
        Returns: {
          attachment_type: string
          attachment_url: string
          client_id: string
          client_name: string
          created_at: string
          id: string
          message: string
          read: boolean
          read_by_client: boolean
          title: string
        }[]
      }
      get_moderation_notifications: {
        Args: { p_org_id: string }
        Returns: {
          client_id: string
          client_name: string
          created_at: string
          id: string
          message: string
          read: boolean
          read_by_client: boolean
          title: string
        }[]
      }
      get_moderation_transactions: {
        Args: { p_org_id: string }
        Returns: {
          amount: number
          amount_received: number
          client_name: string
          created_at: string
          date: string
          description: string
          id: string
          payment_method: string
          type: string
        }[]
      }
      get_org_client_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          avulsa_count: number
          client_count: number
          gestante_count: number
          organization_id: string
          puerpera_count: number
        }[]
      }
      get_org_last_access: {
        Args: Record<PropertyKey, never>
        Returns: {
          app_version: string
          last_access: string
          organization_id: string
          platform: string
        }[]
      }
      get_org_match_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          client_city: string
          client_dpp: string
          client_full_name: string
          client_phone: string
          client_preferred_name: string
          client_pregnancy_weeks: number
          client_state: string
          client_status: string
          created_at: string
          id: string
          message: string
          organization_id: string
          plan_name: string
          plan_setting_id: string
          plan_value: number
          status: string
          visitor_client_id: string
          visitor_user_id: string
        }[]
      }
      get_plan_by_id: {
        Args: { p_plan_id: string }
        Returns: {
          id: string
          is_free: boolean
          name: string
          price_monthly: number
          price_yearly: number
        }[]
      }
      get_public_doula_plans: {
        Args: { p_organization_id: string }
        Returns: {
          default_value: number
          description: string
          features: string[]
          id: string
          name: string
          plan_type: Database["public"]["Enums"]["plan_type"]
        }[]
      }
      get_public_doulas: {
        Args: Record<PropertyKey, never>
        Returns: {
          bio: string
          city: string
          id: string
          instagram: string
          latitude: number
          logo_url: string
          longitude: number
          name: string
          neighborhood: string
          nome_exibicao: string
          primary_color: string
          secondary_color: string
          service_areas: string[]
          state: string
          whatsapp: string
        }[]
      }
      get_user_organization_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_org_member: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      recompute_client_payment_status: {
        Args: { p_client_id: string }
        Returns: undefined
      }
      reconcile_subscription_plan: {
        Args: { p_user_id: string }
        Returns: string
      }
      reject_doula_match_request: {
        Args: { p_notes?: string; p_request_id: string }
        Returns: undefined
      }
      revert_installment_payment: {
        Args: { p_payment_id: string }
        Returns: undefined
      }
      send_in_app_announcement:
        | {
            Args: {
              p_audience?: string
              p_message: string
              p_organization_id?: string
              p_title: string
            }
            Returns: number
          }
        | {
            Args: {
              p_audience: string
              p_message: string
              p_organization_id: string
              p_target_device: string
              p_title: string
            }
            Returns: number
          }
      set_diary_sharing: { Args: { _share: boolean }; Returns: undefined }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "client"
        | "super_admin"
        | "visitor"
      birth_type:
        | "natural"
        | "normal_induzido"
        | "cesarea_intraparto"
        | "cesarea_eletiva"
      client_status: "tentante" | "gestante" | "lactante" | "outro"
      expense_category:
        | "social_media"
        | "filmmaker"
        | "marketing"
        | "material_hospitalar"
        | "material_escritorio"
        | "transporte"
        | "formacao"
        | "equipamentos"
        | "servicos_terceiros"
        | "outros"
      expense_type: "material_trabalho" | "servicos_contratados"
      org_plan: "free" | "pro" | "premium"
      org_status: "ativo" | "suspenso" | "pendente"
      payment_method: "pix" | "cartao" | "dinheiro" | "transferencia"
      payment_status: "pendente" | "pago" | "parcial"
      plan_type: "basico" | "intermediario" | "completo" | "avulso"
      transaction_payment_method:
        | "pix"
        | "cartao"
        | "dinheiro"
        | "transferencia"
        | "boleto"
      transaction_type: "receita" | "despesa"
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
      app_role: [
        "admin",
        "moderator",
        "user",
        "client",
        "super_admin",
        "visitor",
      ],
      birth_type: [
        "natural",
        "normal_induzido",
        "cesarea_intraparto",
        "cesarea_eletiva",
      ],
      client_status: ["tentante", "gestante", "lactante", "outro"],
      expense_category: [
        "social_media",
        "filmmaker",
        "marketing",
        "material_hospitalar",
        "material_escritorio",
        "transporte",
        "formacao",
        "equipamentos",
        "servicos_terceiros",
        "outros",
      ],
      expense_type: ["material_trabalho", "servicos_contratados"],
      org_plan: ["free", "pro", "premium"],
      org_status: ["ativo", "suspenso", "pendente"],
      payment_method: ["pix", "cartao", "dinheiro", "transferencia"],
      payment_status: ["pendente", "pago", "parcial"],
      plan_type: ["basico", "intermediario", "completo", "avulso"],
      transaction_payment_method: [
        "pix",
        "cartao",
        "dinheiro",
        "transferencia",
        "boleto",
      ],
      transaction_type: ["receita", "despesa"],
    },
  },
} as const
