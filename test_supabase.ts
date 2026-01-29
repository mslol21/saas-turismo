import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.VITE_SUPABASE_URL || ''
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  try {
    const { data, error } = await supabase.from('User').select('count').single()
    if (error) {
      console.error('Supabase query error:', error)
    } else {
      console.log('Supabase query success! Data:', data)
    }
  } catch (err) {
    console.error('Catch error:', err)
  }
}

testConnection()
