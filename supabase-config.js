/*
  MUSE CLOUD CONFIG
  1. Create a Supabase project.
  2. Copy the Project URL and the public anon/publishable key from Project Settings → API.
  3. Paste them below, then upload this file beside index.html to GitHub Pages.

  IMPORTANT:
  - The anon/publishable key is intended for browser use. Row Level Security protects user data.
  - NEVER put service_role, secret API keys, database passwords, or your Telegram bot token here.
*/
window.MUSE_SUPABASE_CONFIG = {
  url: "https://YOUR_PROJECT_REF.supabase.co",
  anonKey: "PASTE_YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE"
};
