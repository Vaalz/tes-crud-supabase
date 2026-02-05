import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://kkbqrqrnpahjspizfrmp.supabase.co'
const supabaseAnonKey = 'sb_publishable__orWjfSxz6AEQ5M47k8rHQ_PfJg5O89'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
