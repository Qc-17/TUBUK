import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Metodo non consentito." }, 405);
  try {
    const authorization = req.headers.get("Authorization") || "";
    const token = authorization.replace(/^Bearer\s+/i, "");
    const { username, display_name } = await req.json();
    if (!token || typeof username !== "string" || !/^[A-Za-z0-9_]{3,24}$/.test(username.trim()) ||
        typeof display_name !== "string" || display_name.length > 80) {
      return json({ ok: false, error: "Dati incompleti o non validi." }, 400);
    }
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return json({ ok: false, error: "Configurazione incompleta." }, 500);

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authData, error: authError } = await admin.auth.getUser(token);
    const user = authData?.user;
    if (authError || !user) return json({ ok: false, error: "Sessione non valida." }, 401);

    const lastSignIn = user.last_sign_in_at ? new Date(user.last_sign_in_at).getTime() : 0;
    if (!lastSignIn || Date.now() - lastSignIn > 5 * 60 * 1000) {
      return json({ ok: false, error: "Per sicurezza, effettua nuovamente l'accesso con la password prima di eliminare l'account." }, 401);
    }

    const { data: profile, error: profileError } = await admin.from("profiles")
      .select("username, display_name").eq("id", user.id).maybeSingle();
    if (profileError || !profile) return json({ ok: false, error: "Profilo non trovato." }, 404);
    if (profile.username !== username.trim() || (profile.display_name || "").trim() !== display_name.trim()) {
      return json({ ok: false, error: "Nome o nome utente non corrispondono al profilo." }, 403);
    }

    const { error: revokeError } = await admin.auth.admin.signOut(token);
    if (revokeError) return json({ ok: false, error: "Non è stato possibile revocare la sessione prima della cancellazione." }, 500);

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id, false);
    if (deleteError) return json({ ok: false, error: "Non è stato possibile eliminare l'account." }, 500);
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "Richiesta non valida o errore interno." }, 400);
  }
});
