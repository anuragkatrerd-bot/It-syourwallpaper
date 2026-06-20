import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://jiwpwlcevrjyjrrnymwd.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

if (!supabaseAnonKey || supabaseAnonKey === "YOUR_SUPABASE_ANON_KEY_HERE") {
  console.error(
    "⚠️ Supabase Anon Key is missing or using placeholder! Please configure VITE_SUPABASE_ANON_KEY in your artifacts/its-your-wallpaper/.env file.\n" +
    "👉 Get your public 'anon' key from: https://supabase.com/dashboard/project/jiwpwlcevrjyjrrnymwd/settings/api"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
