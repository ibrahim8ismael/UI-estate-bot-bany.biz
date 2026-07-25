import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

async function fetchOpenApi() {
  const res = await fetch(`${supabaseUrl}/rest/v1/`, {
    method: "GET",
    headers: {
      "apikey": serviceRoleKey,
      "Authorization": `Bearer ${serviceRoleKey}`,
      "Accept": "application/openapi+json"
    }
  })
  const json = await res.json()
  const { definitions } = json
  console.log(JSON.stringify({ Property: definitions.Property, Admin: definitions.Admin }, null, 2))
}

fetchOpenApi().catch(console.error)
