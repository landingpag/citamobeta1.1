# 🎯 CITAMO - Plataforma de Agenda para Negocios de Servicios

**Tu negocio, a tiempo.**

Citamo es la plataforma de agenda más simple y poderosa para cualquier negocio de servicios. Nail studios, pilates, consultorios, dentistas, crossfit, gyms, barberías, spas, veterinarias y más.

---

## 📋 Contenido

- [Características](#características)
- [Tecnología](#tecnología)
- [Instalación](#instalación)
- [Configuración Base de Datos](#configuración-base-de-datos)
- [Uso](#uso)
- [Estructura de Carpetas](#estructura-de-carpetas)
- [Identidad de Marca](#identidad-de-marca)
- [Variables de Entorno](#variables-de-entorno)

---

## ✨ Características

✅ **Cero configuraciones** - En 5 minutos tu negocio ya tiene agenda digital
✅ **Recordatorios automáticos** - SMS y email a tus clientes
✅ **Dashboard intuitivo** - Panel de administración potente y simple
✅ **Para cualquier rubro** - Funciona con cualquier negocio de servicios
✅ **Seguridad garantizada** - Datos protegidos y privacidad asegurada
✅ **Gratis para empezar** - Sin tarjeta de crédito necesaria

---

## 🛠️ Tecnología

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (vía Supabase)
- **Autenticación**: Supabase Auth
- **Hosting**: Vercel
- **UI Icons**: Lucide React

---

## 🚀 Instalación

### Requisitos previos
- Node.js 18+
- npm o yarn
- Git

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/citamo-scheduling-platform.git
cd citamo-demo
```

### Paso 2: Instalar dependencias

```bash
npm install
# o
yarn install
```

### Paso 3: Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_key

# Base de datos
DATABASE_URL=postgresql://usuario:password@localhost:5432/citamo

# API (opcional)
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Paso 4: Crear base de datos

```bash
psql -U postgres -f DATABASE_SCHEMA.sql
```

O copia el contenido de `DATABASE_SCHEMA.sql` y ejecuta en tu cliente PostgreSQL preferido.

### Paso 5: Ejecutar en desarrollo

```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📊 Configuración Base de Datos

### Opción 1: PostgreSQL Local

```bash
# Crear base de datos
createdb citamo

# Ejecutar schema
psql citamo -f DATABASE_SCHEMA.sql
```

### Opción 2: Supabase (Recomendado)

1. Ve a [supabase.com](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a SQL Editor
4. Abre un nuevo query
5. Copia y pega el contenido de `DATABASE_SCHEMA.sql`
6. Ejecuta (Cmd + Enter)
7. Copia las credenciales en `.env.local`

### Tablas principales

- **businesses**: Información del negocio
- **users**: Administradores del negocio
- **clients**: Clientes del negocio
- **appointments**: Citas reservadas
- **services**: Servicios que ofrece
- **staff**: Profesionales del negocio
- **business_hours**: Horarios de atención
- **notifications**: Historial de notificaciones

Ver `DATABASE_SCHEMA.sql` para la estructura completa.

---

## 💻 Uso

### Página Principal
- **URL**: `/`
- **Audiencia**: Visitantes y clientes potenciales
- **Contenido**: Descripción de Citamo, servicios, características, CTA

### Agendar Cita (Cliente)
- **URL**: `/reservar`
- **Flujo**: Seleccionar servicio → Seleccionar fecha/hora → Ingresar datos → Confirmación
- **Demo**: Usa cualquier información para probar

### Panel de Administración
- **URL**: `/admin`
- **Acceso**: Admin del negocio
- **Funciones**: Ver citas, confirmar, cancelar, estadísticas

---

## 📁 Estructura de Carpetas

```
citamo-demo/
├── app/
│   ├── layout.tsx              # Layout raíz
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Estilos globales
│   ├── admin/
│   │   └── page.tsx            # Dashboard admin
│   └── reservar/
│       └── page.tsx            # Página de reservas
├── components/                 # Componentes reutilizables
├── lib/
│   ├── types.ts               # TypeScript types
│   ├── supabase.ts            # Cliente Supabase
│   └── store.ts               # Estado global
├── public/                    # Assets estáticos
├── DATABASE_SCHEMA.sql        # Schema de BD
├── tailwind.config.ts         # Config Tailwind
├── tsconfig.json              # Config TypeScript
├── next.config.mjs            # Config Next.js
├── postcss.config.mjs         # Config PostCSS
└── README.md                  # Este archivo
```

---

## 🎨 Identidad de Marca

### Colores

| Nombre | Código | Uso |
|--------|--------|-----|
| Coral (Primario) | `#FF6B6B` | Botones principales, CTAs, identidad |
| Coral Soft | `#FF8585` | Hover states |
| Coral Dark | `#E55555` | Estados presionados |
| Teal (Secundario) | `#43D9AD` | Acentos, confirmaciones |
| Surface | `#0B0B14` | Fondo principal |
| Card | `#13131E` | Cards y contenedores |
| Ink | `#F5F5FF` | Texto principal |
| Muted | `#8888A0` | Texto secundario |

### Tipografía

- **Familia**: Plus Jakarta Sans
- **Pesos**: Light (300), Regular (400), Semibold (600), Extrabold (800)
- **Fallback**: system-ui, sans-serif

### Bordes Redondeados

- `xl`: 12px
- `2xl`: 16px
- `3xl`: 20px

### Componentes

- **Botones**: Redondeado 2xl, padding variable
- **Cards**: Redondeado 2xl, borde sutil
- **Badges**: Redondeado xl, con color de estado
- **Inputs**: Redondeado xl, borde sutil

### Do's & Don'ts

✅ **Hacer**:
- Usar coral como color dominante en CTAs
- Mantener espacios negativos en el logo
- Teal solo como acento complementario
- Textos cortos y directos
- Mensajes de error empáticos

❌ **No hacer**:
- Cambiar colores del logo
- Usar gradientes en el logo
- Mezclar tipografías ajenas al sistema
- Jerga técnica sin traducción
- CTAs vagos como "Click aquí"

---

## 🔑 Variables de Entorno

```env
# Base de datos
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Opcional - Base de datos local
DATABASE_URL=postgresql://usuario:password@localhost:5432/citamo

# API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Modo desarrollo
NODE_ENV=development
```

---

## 📱 Responsive Design

- ✅ Mobile first
- ✅ Tablets (768px)
- ✅ Desktop (1024px+)
- ✅ Pantallas grandes (1280px+)

---

## 🔐 Seguridad

- ✅ Validación de entrada
- ✅ CORS configurado
- ✅ Datos encriptados en tránsito
- ✅ Autenticación con Supabase
- ✅ SQL Injection protegido

---

## 🚀 Deploy a Producción

### Vercel (Recomendado)

1. Sube el código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Conecta tu repositorio
4. Configura variables de entorno
5. Deploy automático

```bash
# O deployar por CLI
npm install -g vercel
vercel
```

### Otros hosts

- Railway
- Render
- Heroku
- AWS

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'tailwindcss'"

```bash
npm install tailwindcss autoprefixer postcss
```

### Error: "Supabase connection failed"

Verifica:
- Variables de entorno correctas
- Base de datos creada
- conexión a internet

### Las citas no se guardan

Verifica:
- Database schema ejecutado correctamente
- Conexión a base de datos activa
- Logs de error en la consola

---

## 📞 Soporte

- 📧 Email: support@citamo.com
- 💬 Discord: [community.citamo.com](https://discord.gg/citamo)
- 📚 Docs: [docs.citamo.com](https://docs.citamo.com)

---

## 📄 Licencia

MIT © 2025 Citamo

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 🎯 Hoja de Ruta (Roadmap)

- [ ] Notificaciones por SMS
- [ ] Notificaciones por Email
- [ ] Reportes y análisis
- [ ] App móvil (iOS/Android)
- [ ] Integraciones con Stripe
- [ ] Landing pages personalizadas
- [ ] API pública
- [ ] Webhooks

---

**Última actualización**: Junio 2025
**Versión**: 1.0.0

Made with ❤️ for service businesses.
