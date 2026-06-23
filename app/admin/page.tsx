'use client'

import { useState } from 'react'
import { Calendar, Clock, Phone, CheckCircle, AlertCircle, Trash2, LogOut } from 'lucide-react'
import Link from 'next/link'

interface Appointment {
  id: number
  clientName: string
  service: string
  time: string
  duration: number
  phone: string
  status: 'confirmada' | 'pendiente' | 'en_espera' | 'disponible' | 'cancelada'
  emoji: string
}

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      clientName: 'María González',
      service: 'Manicure + Pedicure',
      time: '10:00',
      duration: 60,
      phone: '+1 555 0123',
      status: 'confirmada',
      emoji: '💅'
    },
    {
      id: 2,
      clientName: 'Laura Méndez',
      service: 'Pilates Individual',
      time: '11:00',
      duration: 45,
      phone: '+1 555 0456',
      status: 'pendiente',
      emoji: '🧘'
    },
    {
      id: 3,
      clientName: 'Carlos Ruiz',
      service: 'Limpieza dental',
      time: '12:30',
      duration: 30,
      phone: '+1 555 0789',
      status: 'en_espera',
      emoji: '🦷'
    },
    {
      id: 4,
      clientName: 'Diego Fernández',
      service: 'Clase Crossfit',
      time: '14:00',
      duration: 60,
      phone: '+1 555 0321',
      status: 'disponible',
      emoji: '🏋'
    },
  ])

  const handleCancel = (id: number) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'cancelada' } : apt
    ))
  }

  const handleConfirm = (id: number) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'confirmada' } : apt
    ))
  }

  const statusBadge = {
    confirmada: { label: 'Confirmada', className: 'badge-success' },
    pendiente: { label: 'Pendiente', className: 'badge-pending' },
    en_espera: { label: 'En espera', className: 'badge-waiting' },
    disponible: { label: 'Disponible', className: 'badge-available' },
    cancelada: { label: 'Cancelada', className: 'badge-cancelled' },
  }

  const stats = [
    { label: 'Citas Hoy', value: appointments.length, icon: Calendar, color: 'text-citamo-coral' },
    { label: 'Confirmadas', value: appointments.filter(a => a.status === 'confirmada').length, icon: CheckCircle, color: 'text-success' },
    { label: 'Pendientes', value: appointments.filter(a => a.status === 'pendiente').length, icon: AlertCircle, color: 'text-warning' },
  ]

  return (
    <div className="min-h-screen bg-citamo-surface">
      {/* Header */}
      <header className="border-b border-citamo-border bg-citamo-card">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-citamo-coral flex items-center justify-center text-white font-extrabold">
              C
            </div>
            <span className="heading-sm">Citamo Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="heading-sm">Hair Studio Demo</p>
              <p className="text-citamo-muted text-sm">Lunes 23 de Junio</p>
            </div>
            <Link href="/" className="btn-secondary">
              <LogOut className="w-4 h-4" />
              Salir
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div key={i} className="card">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-citamo-muted text-sm">{stat.label}</p>
                    <p className="heading-md mt-2">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Appointments Table */}
        <div className="card">
          <div className="flex justify-between items-center mb-8">
            <h2 className="heading-md">Citas de hoy</h2>
            <div className="text-citamo-muted text-sm">
              {appointments.length} pendientes
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-citamo-border">
                  <th className="text-left py-4 px-4 text-citamo-muted font-semibold">Cliente</th>
                  <th className="text-left py-4 px-4 text-citamo-muted font-semibold">Servicio</th>
                  <th className="text-left py-4 px-4 text-citamo-muted font-semibold">Hora</th>
                  <th className="text-left py-4 px-4 text-citamo-muted font-semibold">Estado</th>
                  <th className="text-left py-4 px-4 text-citamo-muted font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr
                    key={apt.id}
                    className="border-b border-citamo-border hover:bg-citamo-hover transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{apt.emoji}</span>
                        <div>
                          <p className="text-citamo-ink font-semibold">{apt.clientName}</p>
                          <p className="text-citamo-muted text-sm flex items-center gap-1">
                            <Phone className="w-3 h-3" />
                            {apt.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-citamo-ink">{apt.service}</p>
                      <p className="text-citamo-muted text-sm flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {apt.duration} min
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-citamo-coral">{apt.time}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className={statusBadge[apt.status].className}>
                        {statusBadge[apt.status].label}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        {apt.status !== 'confirmada' && (
                          <button
                            onClick={() => handleConfirm(apt.id)}
                            className="btn-success text-sm px-3 py-1"
                          >
                            Confirmar
                          </button>
                        )}
                        {apt.status !== 'cancelada' && (
                          <button
                            onClick={() => handleCancel(apt.id)}
                            className="btn-danger text-sm px-3 py-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="card border-citamo-coral border-2">
            <h3 className="heading-sm mb-4">Agendar Nueva Cita</h3>
            <p className="text-citamo-muted mb-6">
              Abre un formulario para registrar nuevas citas de forma manual
            </p>
            <button className="btn-primary w-full">
              + Nueva Cita
            </button>
          </div>

          <div className="card border-citamo-teal border-2">
            <h3 className="heading-sm mb-4 text-citamo-teal">Configuración</h3>
            <p className="text-citamo-muted mb-6">
              Gestiona horarios, servicios, precios y más
            </p>
            <button className="btn-secondary w-full">
              Ir a Configuración
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
