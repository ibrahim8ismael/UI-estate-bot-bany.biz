export type Json = string | number | boolean | null | Json[] | { [key: string]: Json | undefined }

export type Database = {
  public: {
    Tables: {
      Admin: {
        Row: {
          id: string
          name: string | null
          email: string
          password: string
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          name?: string | null
          email: string
          password: string
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          name?: string | null
          email?: string
          password?: string
          createdAt?: string
          updatedAt?: string
        }
        Relationships: []
      }
      Property: {
        Row: {
          id: string
          operationType: string
          name: string
          price: number
          area: number
          pricePerSqm: number
          location: string
          buildYear: number | null
          finishing: string | null
          elevatorsCount: number
          hasGarage: boolean
          propertyStatus: string | null
          rentValue: number | null
          rentPeriod: string | null
          securityDeposit: number | null
          createdAt: string
          updatedAt: string
          category: string
        }
        Insert: {
          id?: string
          operationType: string
          name: string
          price: number
          area: number
          pricePerSqm: number
          location: string
          buildYear?: number | null
          finishing?: string | null
          elevatorsCount?: number
          hasGarage?: boolean
          propertyStatus?: string | null
          rentValue?: number | null
          rentPeriod?: string | null
          securityDeposit?: number | null
          createdAt?: string
          updatedAt?: string
          category?: string
        }
        Update: {
          id?: string
          operationType?: string
          name?: string
          price?: number
          area?: number
          pricePerSqm?: number
          location?: string
          buildYear?: number | null
          finishing?: string | null
          elevatorsCount?: number
          hasGarage?: boolean
          propertyStatus?: string | null
          rentValue?: number | null
          rentPeriod?: string | null
          securityDeposit?: number | null
          createdAt?: string
          updatedAt?: string
          category?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export type Admin = Database["public"]["Tables"]["Admin"]["Row"]
export type Property = Database["public"]["Tables"]["Property"]["Row"]
