'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, Clock, User, Phone, Mail, CheckCircle } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
}

export default function BookingPage() {
  const [step, setStep] = useState<'services' | 'datetime' | 'info' | 'confirm'>('services')
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const services = [
    { id: 'manicure', name: 'Manicure + Pedicure', emoji: '💅', duration: 60, price: '$50' },
    { id: 'pilates', name: 'Pilates Individual', emoji: '🧘', duration: 45, price: '$40' },
    { id: 'dental', name: 'Limpieza Dental', emoji: '🦷', duration: 30, price: '$75' },
    { id: 'crossfit', name: 'Clase Crossfit', emoji: '🏋', duration: 60, price: '$25' },
  ]

  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']

  const handleServiceSelect = (serviceId: string) => {
    setFormData({ ...formData, service: serviceId })
    setStep('datetime')
  }

  const handleDateTimeSelect = () => {
    if (formData.date && formData.time) {
      setStep('info')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.phone) {
      setSubmitted(true)
      setStep('confirm')
    }
  }

  const selectedService = services.find(s => s.id === formData.service)

  return (
    <div className="min-h-screen bg-gradient-to-b from-citamo-surface via-citamo-card to-citamo-surface">
      {/* Header */}
      <header className="border-b border-citamo-border">
        <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-citamo-coral flex items-center justify-center text-white font-extrabold">
              C
            </div>
            <span className="heading-sm">Citamo</span>
          </Link>
          <p className="text-citamo-muted">Reserva tu cita en minutos</p>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {!submitted ? (
          <>
            {/* Progress */}
            <div className="flex gap-4 mb-12 justify-center">
              {['services', 'datetime', 'info', 'confirm'].map((s, i) => (
                <div
                  key={s}
                  className={`flex items-center gap-2 ${
                    step === s ? 'text-citamo-coral' : 'text-citamo-muted'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                      step === s
                        ? 'bg-citamo-coral text-white'
                        : 'bg-citamo-border text-citamo-muted'
                    }`}
                  >
                    {i + 1}
                  </div>
                  {i < 3 && <div className="w-8 h-0.5 bg-citamo-border" />}
                </div>
              ))}
            </div>

            {/* Step 1: Select Service */}
            {step === 'services' && (
              <div>
                <h2 className="heading-md text-center mb-12">¿Qué servicio necesitas?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => handleServiceSelect(service.id)}
                      className={`card text-left hover:border-citamo-coral transition-all group cursor-pointer ${
                        formData.service === service.id
                          ? 'border-citamo-coral border-2 bg-citamo-hover'
                          : ''
                      }`}
                    >
                      <div className="text-5xl mb-4">{service.emoji}</div>
                      <h3 className="heading-sm mb-2 group-hover:text-citamo-coral transition-colors">
                        {service.name}
                      </h3>
                      <div className="flex justify-between items-center">
                        <div className="flex gap-4 text-citamo-muted text-sm">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {service.duration} min
                          </span>
                          <span className="font-semibold text-citamo-coral">
                            {service.price}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 'datetime' && (
              <div className="card max-w-2xl mx-auto">
                <h2 className="heading-md mb-8">¿Cuándo lo hacemos?</h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-citamo-ink font-semibold mb-4">
                      <Calendar className="w-5 h-5 inline mr-2" />
                      Fecha
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-citamo-ink font-semibold mb-4">
                      <Clock className="w-5 h-5 inline mr-2" />
                      Hora
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setFormData({ ...formData, time })}
                          className={`py-3 rounded-xl font-semibold transition-all ${
                            formData.time === time
                              ? 'bg-citamo-coral text-white'
                              : 'bg-citamo-hover text-citamo-ink hover:bg-citamo-border'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-citamo-hover border border-citamo-border rounded-xl p-4">
                    <p className="text-citamo-muted text-sm">
                      <strong>Servicio:</strong> {selectedService?.name}
                    </p>
                    {formData.date && (
                      <p className="text-citamo-muted text-sm mt-2">
                        <strong>Tu cita:</strong> {new Date(formData.date).toLocaleDateString('es-ES', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })} a las {formData.time}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setStep('services')}
                      className="btn-secondary flex-1"
                    >
                      Volver
                    </button>
                    <button
                      onClick={handleDateTimeSelect}
                      disabled={!formData.date || !formData.time}
                      className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Personal Info */}
            {step === 'info' && (
              <form onSubmit={handleSubmit} className="card max-w-2xl mx-auto">
                <h2 className="heading-md mb-8">Tus datos</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-citamo-ink font-semibold mb-2">
                      <User className="w-5 h-5 inline mr-2" />
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Tu nombre"
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-citamo-ink font-semibold mb-2">
                      <Mail className="w-5 h-5 inline mr-2" />
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="tu@email.com"
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-citamo-ink font-semibold mb-2">
                      <Phone className="w-5 h-5 inline mr-2" />
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="input w-full"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setStep('datetime')}
                      className="btn-secondary flex-1"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="btn-primary flex-1"
                    >
                      Confirmar Cita
                    </button>
                  </div>
                </div>
              </form>
            )}
          </>
        ) : (
          /* Confirmation */
          <div className="card max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
            <h2 className="heading-md mb-4">¡Cita reservada!</h2>
            <p className="text-citamo-muted mb-8">
              Tu reserva ha sido confirmada. Te enviaremos un recordatorio por email y SMS 24 horas antes.
            </p>

            <div className="bg-citamo-hover border border-citamo-border rounded-xl p-6 mb-8 text-left">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-citamo-muted">Servicio</p>
                  <p className="text-citamo-ink font-semibold">{selectedService?.name}</p>
                </div>
                <div>
                  <p className="text-citamo-muted">Duración</p>
                  <p className="text-citamo-ink font-semibold">{selectedService?.duration} minutos</p>
                </div>
                <div>
                  <p className="text-citamo-muted">Fecha</p>
                  <p className="text-citamo-ink font-semibold">
                    {new Date(formData.date).toLocaleDateString('es-ES', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-citamo-muted">Hora</p>
                  <p className="text-citamo-ink font-semibold">{formData.time}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 flex-wrap justify-center">
              <Link href="/" className="btn-secondary">
                Volver al Inicio
              </Link>
              <Link href="/admin" className="btn-primary">
                Ver Panel Admin
              </Link>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-citamo-border mt-24 py-12 text-center text-citamo-muted">
        <p>© 2025 Citamo. Tu negocio, a tiempo.</p>
      </footer>
    </div>
  )
}
