
const SUPABASE_URL = "https://mexwjdojxpistyawitwz.supabase.co";
const SUPABASE_KEY = "sb_publishable_JXf4siAPH2Xt86LtwZA_bA_xUDdezq2";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase Client berhasil dibuat:", window.supabaseClient);