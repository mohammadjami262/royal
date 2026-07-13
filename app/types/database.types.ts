// Database types for Supabase
// Run `npx supabase gen types typescript --project-id ovqidznvtfdfoahsvyzv --schema public > app/types/database.types.ts` to regenerate
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      sign_in: {
        Row: {
          id: string
          user_name: string
          email: string
          password: string
          created_at: string | null
        }
        Insert: {
          id?: string
          user_name: string
          email: string
          password: string
          created_at?: string | null
        }
        Update: {
          id?: string
          user_name?: string
          email?: string
          password?: string
          created_at?: string | null
        }
      }
    }
    Views: {
      // Add your views here
    }
    Functions: {
      // Add your functions here
    }
    Enums: {
      // Add your enums here
    }
  }
}