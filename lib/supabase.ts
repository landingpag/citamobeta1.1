import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function getBusinesses() {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('active', true)

  if (error) throw error
  return data
}

export async function getAppointments(businessId: number, date: string) {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('business_id', businessId)
    .eq('appointment_date', date)
    .order('start_time', { ascending: true })

  if (error) throw error
  return data
}

export async function getClients(businessId: number) {
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('business_id', businessId)
    .eq('active', true)

  if (error) throw error
  return data
}

export async function getServices(businessId: number) {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('business_id', businessId)
    .eq('active', true)

  if (error) throw error
  return data
}

export async function createAppointment(appointment: any) {
  const { data, error } = await supabase
    .from('appointments')
    .insert([appointment])
    .select()

  if (error) throw error
  return data?.[0]
}

export async function updateAppointment(id: number, updates: any) {
  const { data, error } = await supabase
    .from('appointments')
    .update(updates)
    .eq('id', id)
    .select()

  if (error) throw error
  return data?.[0]
}

export async function createClient(client: any) {
  const { data, error } = await supabase
    .from('clients')
    .insert([client])
    .select()

  if (error) throw error
  return data?.[0]
}

export async function getAvailableSlots(businessId: number, serviceId: number, date: string) {
  const { data, error } = await supabase
    .from('appointment_slots')
    .select('*')
    .eq('business_id', businessId)
    .eq('service_id', serviceId)
    .eq('slot_date', date)
    .eq('available', true)
    .order('start_time', { ascending: true })

  if (error) throw error
  return data
}
