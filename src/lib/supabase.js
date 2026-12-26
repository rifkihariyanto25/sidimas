import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cijfaqnzywjrbzqvgrnd.supabase.co'
const supabaseAnonKey = 'sb_publishable_ogAQ6-Y9lRcoqH_irzplQQ_n_v7BS5m'

// The publishable key is meant to be public. Writes are protected by the RLS rules in supabase/policies.sql.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// app_metadata can only be changed by the project owner, never by the user.
export const isAdmin = (user) => user?.app_metadata?.role === 'admin'
