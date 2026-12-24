import { createClient } from "@supabase/supabase-js";
import { STORAGE_LIMITS } from "../data/constants.js";

const url = (import.meta.env?.VITE_SUPABASE_URL || "").trim().replace(/\/+$/, "");
const anonKey = (import.meta.env?.VITE_SUPABASE_ANON_KEY || "").trim();
const bucket = (import.meta.env?.VITE_SUPABASE_STORAGE_BUCKET || "gift-media").trim();

export const isSupabaseConfigured = Boolean(
  url && /^https:\/\/.+\.supabase\.co$/i.test(url) && anonKey && anonKey.length > 20
);

export const SUPABASE_URL = url;
export const SUPABASE_ANON_KEY = anonKey;
export const STORAGE_BUCKET = bucket;
export const STORAGE_LIMITS_CONFIG = STORAGE_LIMITS;

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      global: { headers: { "x-client-info": "victor-tech-gifts" } },
    })
  : null;
