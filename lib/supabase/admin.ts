import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Note: This client uses the service role key and bypasses Row Level Security (RLS).
// NEVER expose this client to the browser or use it in client components.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
