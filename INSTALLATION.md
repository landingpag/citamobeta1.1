# 📦 Guía de Instalación - CITAMO

**Tu negocio, a tiempo.**

Esta guía te llevará paso a paso a tener Citamo funcionando en tu máquina local.

---

## ⏱️ Tiempo estimado: 10-15 minutos

---

## 🎯 Requisitos previos

Antes de empezar, asegúrate de tener instalado:

- ✅ **Node.js** 18 o superior → [descargar](https://nodejs.org)
- ✅ **npm** (viene con Node.js)
- ✅ **Git** → [descargar](https://git-scm.com)
- ✅ **PostgreSQL** (opcional, si usas BD local) → [descargar](https://www.postgresql.org/download)

### Verificar instalación

```bash
node --version    # Debe mostrar v18.0.0 o superior
npm --version     # Debe mostrar 9.0.0 o superior
git --version     # Debe mostrar una versión
```

---

## 📋 Paso 1: Clonar o descargar el repositorio

### Opción A: Clonar desde Git (Recomendado)

```bash
git clone https://github.com/tu-usuario/citamo-demo.git
cd citamo-demo
```

### Opción B: Descargar ZIP

1. Ve a https://github.com/tu-usuario/citamo-demo
2. Click en "Code" → "Download ZIP"
3. Descomprime la carpeta
4. Abre terminal en la carpeta descomprimida

---

## 🔧 Paso 2: Instalar dependencias

```bash
npm install
```

Esto descargará todas las librerías necesarias (Next.js, React, Tailwind, etc).
El proceso toma 2-3 minutos dependiendo de tu velocidad de internet.

✅ Cuando termine, verás una carpeta `node_modules/` (se puede ignorar)

---

## 🗄️ Paso 3: Configurar Base de Datos

Tienes dos opciones:

### Opción A: Supabase (Recomendado - Nube)

1. Ve a https://supabase.com y crea una cuenta gratuita
2. Click "New Project"
3. Configura:
   - **Project name**: Citamo Demo
   - **Password**: Anota esto en lugar seguro
   - **Region**: Elige la más cercana a ti
4. Espera a que se cree (1-2 minutos)
5. Cuando esté listo:
   - Ve a **SQL Editor**
   - Click en **New Query**
   - Copia TODO el contenido de `DATABASE_SCHEMA.sql`
   - Pégalo en el editor
   - Click **Run** (o Cmd + Enter)
6. Obtén las credenciales:
   - Click en **Settings** → **API**
   - Copia: **Project URL** y **anon (public) key**

### Opción B: PostgreSQL Local

```bash
# Crear base de datos
createdb citamo

# Crear tablas
psql citamo -f DATABASE_SCHEMA.sql

# Verificar que se creó
psql citamo -c "\dt"
```

---

## 🔑 Paso 4: Configurar variables de entorno

1. En la carpeta del proyecto, copia `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

2. Abre `.env.local` en tu editor de texto favorito

3. Rellena con tus credenciales:

**Si usas Supabase:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Si usas PostgreSQL local:**
```env
DATABASE_URL=postgresql://usuario:password@localhost:5432/citamo
```

⚠️ **Importante**: 
- NO compartas este archivo
- NO lo subes a GitHub
- `.env.local` ya está en `.gitignore` (ignorado automáticamente)

---

## 🚀 Paso 5: Ejecutar en desarrollo

```bash
npm run dev
```

Verás output similar a:

```
> citamo-demo@1.0.0 dev
> next dev

  ▲ Next.js 14.2.18
  - Local:        http://localhost:3000
```

✅ **¡Listo!** Tu aplicación está corriendo.

---

## 🌐 Paso 6: Abrir en navegador

1. Abre tu navegador favorito
2. Ve a: **http://localhost:3000**
3. Deberías ver la página principal de Citamo

---

## 🧪 Paso 7: Probar la aplicación

### Página Principal (/)
- Descripción de Citamo
- Botón "Agendar Cita"
- Botón "Ingresar"

### Agendar Cita (/reservar)
1. Click en "Agendar Cita" o ve a http://localhost:3000/reservar
2. Sigue el flujo:
   - Selecciona un servicio
   - Selecciona fecha y hora
   - Ingresa tus datos
   - Confirma
3. Deberías ver mensaje de éxito

### Panel Admin (/admin)
1. Ve a http://localhost:3000/admin
2. Verás:
   - Dashboard con estadísticas
   - Tabla de citas del día
   - Botones para confirmar/cancelar

---

## 📁 Archivos importantes

| Archivo | Descripción |
|---------|-----------|
| `package.json` | Dependencias del proyecto |
| `.env.local` | Variables de entorno (NO subir a git) |
| `DATABASE_SCHEMA.sql` | Script para crear tablas |
| `README.md` | Documentación completa |
| `BRAND_GUIDELINES.md` | Identidad visual y de marca |
| `DEPLOYMENT.md` | Cómo subir a producción |
| `app/` | Código de la aplicación |

---

## 🛑 Solucionar problemas

### Error: "Cannot find module 'next'"

```bash
npm install
npm run dev
```

### Error: "EACCES: permission denied"

En Mac/Linux:
```bash
sudo chown -R $USER /Users/tu-usuario/CITAMO/citamo-demo
npm install
```

### Error: "Port 3000 already in use"

```bash
npm run dev -- -p 3001
```

O especifica otro puerto como `3001`, `3002`, etc.

### Error: "Database connection refused"

- Verifica que PostgreSQL está corriendo: `psql --version`
- Verifica credenciales en `.env.local`
- Si usas Supabase, verifica URLs y keys

### La página se ve rota (sin estilos)

```bash
npm run build
npm run dev
```

---

## 📝 Próximos pasos

### 1. Explorar el código

```
app/
├── page.tsx              # Landing page
├── layout.tsx            # Layout principal
├── globals.css           # Estilos globales
├── admin/page.tsx        # Dashboard
└── reservar/page.tsx     # Formulario de reservas
```

### 2. Customizar para tu negocio

Edit `app/page.tsx` para cambiar:
- Nombre del negocio
- Descripción
- Servicios
- Colores (en `tailwind.config.ts`)

### 3. Conectar con Supabase (si no lo hiciste)

- Usa `lib/supabase.ts` para conectar a base de datos
- Los datos se guardarán en Supabase automáticamente

### 4. Deploy a producción

Ver `DEPLOYMENT.md` para guías de:
- Vercel (recomendado)
- Railway
- Docker
- Render

---

## 🔍 Estructura de carpetas completa

```
citamo-demo/
├── app/                          # Código de Next.js
│   ├── page.tsx                 # Landing page (/)
│   ├── layout.tsx               # Layout raíz
│   ├── globals.css              # Estilos globales
│   ├── admin/
│   │   └── page.tsx             # Dashboard (/admin)
│   └── reservar/
│       └── page.tsx             # Reservas (/reservar)
│
├── lib/                          # Lógica reutilizable
│   ├── types.ts                 # TypeScript types
│   └── supabase.ts              # Cliente Supabase
│
├── public/                       # Assets estáticos
│   └── (imágenes, fuentes, etc)
│
├── .env.example                 # Plantilla de variables
├── .env.local                   # Variables (crear copia)
├── .gitignore                   # Archivos ignorados por git
├── DATABASE_SCHEMA.sql          # Schema de BD
├── package.json                 # Dependencias
├── tsconfig.json                # Config TypeScript
├── next.config.mjs              # Config Next.js
├── tailwind.config.ts           # Config Tailwind
├── postcss.config.mjs           # Config PostCSS
│
├── README.md                    # Documentación principal
├── INSTALLATION.md              # Este archivo
├── DEPLOYMENT.md                # Cómo deployal
├── BRAND_GUIDELINES.md          # Identidad visual
│
└── node_modules/                # Dependencias (creado por npm)
```

---

## ✅ Checklist de instalación

- [ ] Node.js instalado (v18+)
- [ ] Repositorio clonado/descargado
- [ ] `npm install` ejecutado exitosamente
- [ ] Base de datos creada (Supabase o PostgreSQL)
- [ ] `.env.local` creado con credenciales
- [ ] `npm run dev` ejecutándose
- [ ] http://localhost:3000 abre correctamente
- [ ] Puedo ver la página principal
- [ ] Puedo navegar a /reservar
- [ ] Puedo navegar a /admin

---

## 📞 ¿Necesitas ayuda?

- 📖 Lee `README.md` para documentación completa
- 🎨 Ve `BRAND_GUIDELINES.md` para entender la identidad
- 🚀 Lee `DEPLOYMENT.md` cuando estés listo para subir
- 💬 Pregunta en [Discord](https://discord.gg/citamo)
- 📧 Email: support@citamo.com

---

## 🎉 ¡Listo!

Ya tienes Citamo corriendo localmente. Ahora puedes:

1. **Explorar** el código
2. **Customizar** para tu negocio
3. **Conectar** tu base de datos
4. **Deploy** a producción
5. **Invitar** a tus clientes a usar

---

**Última actualización**: Junio 2025
**Versión**: 1.0.0

Made with ❤️ for service businesses.
