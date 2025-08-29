import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://nocxemfhzakqtclpzonu.supabase.co"; // من Supabase Dashboard
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5vY3hlbWZoemFrcXRjbHB6b251Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2MTAxOTgsImV4cCI6MjA3MTE4NjE5OH0.EVhrsJNxo9mHg1oB-dI0_hrF2lM21evCS0QyBCIz2go"; // من Supabase Dashboard

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
