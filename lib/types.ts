export type Business = {
  id: number
  name: string
  email: string
  phone: string
  website?: string
  category?: string
  description?: string
  timezone: string
  active: boolean
  created_at: string
  updated_at: string
}

export type Service = {
  id: number
  business_id: number
  name: string
  description?: string
  duration_minutes: number
  price?: number
  emoji?: string
  color?: string
  active: boolean
  created_at: string
  updated_at: string
}

export type Client = {
  id: number
  business_id: number
  name: string
  email?: string
  phone: string
  notes?: string
  total_appointments: number
  lifetime_value?: number
  preferred_contact: string
  active: boolean
  created_at: string
  updated_at: string
}

export type Appointment = {
  id: number
  business_id: number
  client_id: number
  service_id: number
  staff_id?: number
  appointment_date: string
  start_time: string
  end_time: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'waiting'
  notes?: string
  reminders_sent: number
  created_at: string
  updated_at: string
  cancelled_at?: string
}

export type Staff = {
  id: number
  business_id: number
  name: string
  email?: string
  phone?: string
  specialties?: string
  working_hours?: string
  active: boolean
  created_at: string
  updated_at: string
}

export type User = {
  id: number
  business_id: number
  email: string
  name: string
  role: 'admin' | 'staff' | 'viewer'
  active: boolean
  last_login?: string
  created_at: string
  updated_at: string
}

export type BusinessHours = {
  id: number
  business_id: number
  day_of_week: number
  open_time?: string
  close_time?: string
  is_closed: boolean
  created_at: string
  updated_at: string
}

export type Notification = {
  id: number
  business_id: number
  appointment_id?: number
  client_id: number
  type: 'reminder' | 'confirmation' | 'cancellation' | 'notification'
  message: string
  channel: 'sms' | 'email' | 'push'
  status: 'pending' | 'sent' | 'failed'
  sent_at?: string
  created_at: string
}
