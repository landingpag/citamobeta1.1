-- ============================================
-- CITAMO - Database Schema
-- Platform de agenda para negocios de servicios
-- ============================================

-- ============================================
-- TABLE: businesses
-- Descripción: Información del negocio
-- ============================================
CREATE TABLE businesses (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  website VARCHAR(255),
  category VARCHAR(100),
  description TEXT,
  timezone VARCHAR(50) DEFAULT 'America/New_York',
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: users (Admin del negocio)
-- Descripción: Usuarios administradores
-- ============================================
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(business_id, email)
);

-- ============================================
-- TABLE: services
-- Descripción: Servicios que ofrece el negocio
-- ============================================
CREATE TABLE services (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  price DECIMAL(10, 2),
  emoji VARCHAR(10),
  color VARCHAR(7),
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: staff
-- Descripción: Profesionales del negocio
-- ============================================
CREATE TABLE staff (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  specialties TEXT,
  working_hours TEXT,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: clients
-- Descripción: Clientes del negocio
-- ============================================
CREATE TABLE clients (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20) NOT NULL,
  notes TEXT,
  total_appointments INTEGER DEFAULT 0,
  lifetime_value DECIMAL(10, 2) DEFAULT 0,
  preferred_contact VARCHAR(20) DEFAULT 'sms',
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(business_id, phone)
);

-- ============================================
-- TABLE: appointments
-- Descripción: Citas reservadas
-- ============================================
CREATE TABLE appointments (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  client_id BIGINT NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  service_id BIGINT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  staff_id BIGINT REFERENCES staff(id) ON DELETE SET NULL,
  appointment_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  reminders_sent INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  cancelled_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- TABLE: appointment_slots
-- Descripción: Horarios disponibles
-- ============================================
CREATE TABLE appointment_slots (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  service_id BIGINT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  staff_id BIGINT REFERENCES staff(id) ON DELETE SET NULL,
  slot_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: business_hours
-- Descripción: Horarios de atención
-- ============================================
CREATE TABLE business_hours (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL,
  open_time TIME,
  close_time TIME,
  is_closed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(business_id, day_of_week)
);

-- ============================================
-- TABLE: notifications
-- Descripción: Historial de notificaciones
-- ============================================
CREATE TABLE notifications (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  appointment_id BIGINT REFERENCES appointments(id) ON DELETE CASCADE,
  client_id BIGINT NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  channel VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pending',
  sent_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- TABLE: analytics
-- Descripción: Datos analíticos
-- ============================================
CREATE TABLE analytics (
  id BIGSERIAL PRIMARY KEY,
  business_id BIGINT NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  event_type VARCHAR(100) NOT NULL,
  data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES
-- ============================================

-- Índices en appointments para búsquedas rápidas
CREATE INDEX idx_appointments_business_date ON appointments(business_id, appointment_date);
CREATE INDEX idx_appointments_client ON appointments(client_id);
CREATE INDEX idx_appointments_service ON appointments(service_id);
CREATE INDEX idx_appointments_status ON appointments(status);

-- Índices en clients
CREATE INDEX idx_clients_business ON clients(business_id);
CREATE INDEX idx_clients_phone ON clients(phone);

-- Índices en services
CREATE INDEX idx_services_business ON services(business_id);

-- Índices en users
CREATE INDEX idx_users_business ON users(business_id);
CREATE INDEX idx_users_email ON users(email);

-- Índices en notifications
CREATE INDEX idx_notifications_business ON notifications(business_id);
CREATE INDEX idx_notifications_client ON notifications(client_id);
CREATE INDEX idx_notifications_status ON notifications(status);

-- Índices en analytics
CREATE INDEX idx_analytics_business ON analytics(business_id);
CREATE INDEX idx_analytics_created ON analytics(created_at);

-- ============================================
-- SAMPLE DATA (DEMO)
-- ============================================

-- Business Demo
INSERT INTO businesses (name, email, phone, website, category, description)
VALUES (
  'Hair Studio Demo',
  'info@hairstudio-demo.com',
  '+1 555 0123',
  'https://hairstudio-demo.com',
  'beauty',
  'Studio de belleza especializado en servicios capilares'
);

-- Services Demo
INSERT INTO services (business_id, name, description, duration_minutes, price, emoji)
VALUES
  (1, 'Manicure + Pedicure', 'Manicure completa con pedicure', 60, 50.00, '💅'),
  (1, 'Pilates Individual', 'Sesión de pilates personalizada', 45, 40.00, '🧘'),
  (1, 'Limpieza Dental', 'Limpieza profesional de dientes', 30, 75.00, '🦷'),
  (1, 'Clase Crossfit', 'Clase funcional de crossfit', 60, 25.00, '🏋');

-- Clients Demo
INSERT INTO clients (business_id, name, email, phone)
VALUES
  (1, 'María González', 'maria@email.com', '+1 555 0123'),
  (1, 'Laura Méndez', 'laura@email.com', '+1 555 0456'),
  (1, 'Carlos Ruiz', 'carlos@email.com', '+1 555 0789'),
  (1, 'Diego Fernández', 'diego@email.com', '+1 555 0321');

-- Appointments Demo
INSERT INTO appointments (business_id, client_id, service_id, appointment_date, start_time, end_time, status)
VALUES
  (1, 1, 1, '2025-06-23', '10:00:00', '11:00:00', 'confirmed'),
  (1, 2, 2, '2025-06-23', '11:00:00', '11:45:00', 'pending'),
  (1, 3, 3, '2025-06-23', '12:30:00', '13:00:00', 'waiting'),
  (1, 4, 4, '2025-06-23', '14:00:00', '15:00:00', 'available');

-- ============================================
-- FIN DEL SCHEMA
-- ============================================
