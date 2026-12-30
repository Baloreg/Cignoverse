import { createClient } from '@supabase/supabase-js';

// Se le variabili d'ambiente mancano (es. anteprima locale senza .env),
// il client viene creato con valori segnaposto: le pagine restano
// utilizzabili e l'autenticazione semplicemente non trova sessioni,
// invece di bloccare tutti gli script della pagina.
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
