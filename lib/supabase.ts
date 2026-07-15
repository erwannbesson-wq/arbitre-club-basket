import "server-only";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Ce client utilise la clé "service role" : il ne doit JAMAIS être importé
// depuis un composant client ("use client") ni exposé au navigateur.
// Toutes les lectures/écritures passent par des Server Actions (voir lib/actions.ts).

let cachedClient: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (cachedClient) return cachedClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Variables d'environnement Supabase manquantes : SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent être définies (voir README.md)."
    );
  }

  cachedClient = createClient(url, key, {
    auth: { persistSession: false },
  });
  return cachedClient;
}
