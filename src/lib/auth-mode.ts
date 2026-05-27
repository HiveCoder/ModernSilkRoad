export function isSupabaseConfigured() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return false;
  }

  if (supabaseUrl.includes("your-project.supabase.co") || supabaseAnonKey === "your-anon-key") {
    return false;
  }

  return true;
}