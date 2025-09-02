import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qwqldvkwpzhcyusyurua.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF3cWxkdmt3cHpoY3l1c3l1cnVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzOTE2NjAsImV4cCI6MjA3MTk2NzY2MH0.MGGsnArNItDOJFCZYWreXbMaLadHBpz1i0HbWX55d2Q";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
