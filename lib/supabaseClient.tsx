import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wktlwyewdkgonbvtbzlr.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndrdGx3eWV3ZGtnb25idnRiemxyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNzg1NDYsImV4cCI6MjA3Nzk1NDU0Nn0.FyzZ-QgYj975Ww3kojkcVX-5lmd_OaYPgfnKq-4n7T4';
export const supabase = createClient(supabaseUrl, supabaseKey);