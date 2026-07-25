import { createClient } from "@supabase/supabase-js"
import bcrypt from "bcryptjs"
import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

async function main() {
  const email = "admin@bany.com"
  const rawPassword = "admin123123"
  const id = crypto.randomUUID()
  
  const hashedPassword = await bcrypt.hash(rawPassword, 10)

  const { data, error } = await supabase.from("Admin").upsert(
    {
      id,
      email,
      name: "Admin Bany",
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    { onConflict: "email", ignoreDuplicates: false }
  )

  if (error) {
    console.error("Error creating admin:", error.message)
    process.exit(1)
  }

  console.log("Admin created successfully:")
  console.log(`Email: ${email}`)
  console.log(`Password: ${rawPassword}`)
}

main().catch(console.error)
