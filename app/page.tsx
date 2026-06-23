'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'

export default function Home() {
  const services = [
    { emoji: '💅', name: 'Nail Studio', desc: 'Manicure, pedicure, uñas acrílicas' },
    { emoji: '🧘', name: 'Pilates', desc: 'Clases individuales y grupales' },
    { emoji: '🦷', name: 'Dentista', desc: 'Consultas, limpiezas, ortodoncia' },
    { emoji: '🏋', name: 'Gym/Crossfit', desc: 'Clases funcionales, entrenamiento personal' },
    { emoji: '🩺', name: 'Consultorio', desc: 'Médicos, psicólogos, nutriólogos' },
    { emoji: '✂', name: 'Barbería', desc: 'Cortes, barba, diseño y tratamientos' },
    { emoji: '💆', name: 'Spa & Masajes', desc: 'Terapéutico, tratamientos faciales' },
    { emoji: '🐾', name: 'Veterinaria', desc: 'Consultas, grooming, vacunas' },
  ]

  const features = [
    {
      title: 'Cero Configuraciones',
      desc: 'En 5 minutos tu negocio ya tiene agenda digital.'
    },
    {
      title: 'Recordatorios Automáticos',
      desc: 'Tus clientes nunca olvidan sus citas. SMS y email.'
    },
    {
      title: 'Dashboard Intuitivo',
      desc: 'Gestiona todo desde un solo lugar. Simple y poderoso.'
    },
    {
      title: 'Para Cualquier Rubro',
      desc: 'Funcionamos para nail studios, dentistas, gyms, consultorio y más.'
    },
    {
      title: 'Seguridad Garantizada',
      desc: 'Tus datos y los de tus clientes están protegidos.'
    },
    {
      title: 'Sin Pagar Nada',
      desc: 'Comienza gratis. Crece sin sorpresas.'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-citamo-surface via-citamo-card to-citamo-surface">
      {/* Header */}
      <header className="border-b border-citamo-border">
        <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-citamo-coral flex items-center justify-center text-white font-extrabold">
              C
            </div>
            <span className="heading-sm">Citamo</span>
          </div>
          <div className="flex gap-4">
            <Link href="/reservar" className="btn-secondary">
              Reservar Cita
            </Link>
            <Link href="/admin" className="btn-primary">
              Ingresar
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="heading-lg mb-6 bg-gradient-to-r from-citamo-coral to-citamo-teal bg-clip-text text-transparent">
          Agenda tu negocio, conecta con tus clientes.
        </h1>
        <p className="text-citamo-muted text-xl mb-12 max-w-2xl mx-auto">
          Citamo es la plataforma de agenda para cualquier negocio de servicios.
          Sin configuraciones complejas. Sin curva de aprendizaje.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/reservar" className="btn-primary text-lg px-8 py-3">
            Comenzar Gratis
          </Link>
          <button className="btn-secondary text-lg px-8 py-3">
            Ver Demo
          </button>
        </div>
        <p className="text-citamo-faint text-sm mt-8">
          <span className="inline-block mr-2">✅</span>
          No requiere tarjeta de crédito
        </p>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="heading-md text-center mb-16">Para cualquier rubro</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service) => (
            <div
              key={service.name}
              className="card hover:border-citamo-coral hover:bg-citamo-hover transition-all group cursor-pointer"
            >
              <div className="text-4xl mb-3">{service.emoji}</div>
              <h3 className="heading-sm mb-2 group-hover:text-citamo-coral transition-colors">
                {service.name}
              </h3>
              <p className="text-citamo-muted text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="heading-md text-center mb-16">¿Por qué Citamo?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="card">
              <div className="w-12 h-12 bg-citamo-coral rounded-xl flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="heading-sm mb-2">{feature.title}</h3>
              <p className="text-citamo-muted">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="card border-citamo-coral border-2">
          <h2 className="heading-md mb-4">Tu negocio, a tiempo.</h2>
          <p className="text-citamo-muted mb-8 text-lg">
            En menos de 5 minutos, tu negocio ya tiene agenda digital.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/reservar" className="btn-primary text-lg px-8 py-3">
              Agendar Cita de Demo
            </Link>
            <Link href="/admin" className="btn-secondary text-lg px-8 py-3">
              Panel de Administración
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-citamo-border py-12 text-center text-citamo-muted">
        <p>© 2025 Citamo. Tu negocio, a tiempo.</p>
      </footer>
    </div>
  )
}
