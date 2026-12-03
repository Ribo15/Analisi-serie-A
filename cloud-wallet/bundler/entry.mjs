// Bundle locale con versione fissata di supabase-js. Nessun CDN al caricamento dell'app.
import { createClient } from '@supabase/supabase-js';
window.BETWALLET_SUPABASE_FACTORY = Object.freeze({ createClient });
