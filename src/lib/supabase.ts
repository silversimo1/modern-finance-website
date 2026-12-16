import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function subscribeToNewsletter(email: string): Promise<{ ok: boolean; error?: string }> {
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  const { error } = await supabase.from('newsletter_subscribers').insert({ email: trimmed });
  if (error) {
    if (error.code === '23505') {
      return { ok: false, error: "You're already subscribed with this email." };
    }
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }
  return { ok: true };
}
