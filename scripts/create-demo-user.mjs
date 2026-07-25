import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const demoEmail = process.env.DEMO_USER_EMAIL ?? "demo@estateflow.local"
const demoPassword = process.env.DEMO_USER_PASSWORD ?? "Demo12345!"
const demoFullName = process.env.DEMO_USER_FULL_NAME ?? "Demo User"
const demoRole = process.env.DEMO_USER_ROLE ?? "admin"

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY."
  )
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function getExistingUserByEmail(email) {
  const { data, error } = await supabase.auth.admin.listUsers()

  if (error) {
    throw error
  }

  return data.users.find((user) => user.email?.toLowerCase() === email.toLowerCase())
}

async function ensureDemoUser() {
  const existingUser = await getExistingUserByEmail(demoEmail)

  if (existingUser) {
    const { error: updateError } = await supabase.auth.admin.updateUserById(
      existingUser.id,
      {
        password: demoPassword,
        email_confirm: true,
        user_metadata: {
          full_name: demoFullName,
        },
      }
    )

    if (updateError) {
      throw updateError
    }

    return existingUser.id
  }

  const { data, error } = await supabase.auth.admin.createUser({
    email: demoEmail,
    password: demoPassword,
    email_confirm: true,
    user_metadata: {
      full_name: demoFullName,
    },
  })

  if (error || !data.user) {
    throw error ?? new Error("Demo user could not be created.")
  }

  return data.user.id
}

async function ensureAccessUser(userId) {
  const { error } = await supabase.from("access_users").upsert(
    {
      id: userId,
      email: demoEmail,
      full_name: demoFullName,
      role: demoRole,
      is_active: true,
    },
    {
      onConflict: "id",
    }
  )

  if (error) {
    throw error
  }
}

async function main() {
  const userId = await ensureDemoUser()
  await ensureAccessUser(userId)

  console.log("Demo user is ready:")
  console.log(`email=${demoEmail}`)
  console.log(`password=${demoPassword}`)
  console.log(`role=${demoRole}`)
  console.log(`user_id=${userId}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
