import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qxnjashxddoaesuauqxr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4bmphc2h4ZGRvYWVzdWF1cXhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0MTY1OTEsImV4cCI6MjA4Nzk5MjU5MX0.s08Ewgu2b6ycGXXEwPa47FPLfsBQ4qGnTJ8aekftquU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
