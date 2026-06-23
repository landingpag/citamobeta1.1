# 🚀 Guía de Deployment - CITAMO

---

## Opción 1: Vercel (Recomendado)

Vercel es la plataforma creada por los creadores de Next.js. Deploy en minutos con CI/CD automático.

### Paso 1: Preparar repositorio

```bash
git init
git add .
git commit -m "Initial commit: Citamo scheduling platform"
git remote add origin https://github.com/tu-usuario/citamo.git
git branch -M main
git push -u origin main
```

### Paso 2: Conectar a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click "New Project"
3. Selecciona tu repositorio de GitHub
4. Configura las variables de entorno:
   ```
   NEXT_PUBLIC_SUPABASE_URL=tu_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
   ```
5. Click "Deploy"

### Paso 3: Verificar deployment

```bash
vercel --prod
```

Listo. Tu aplicación estará en: `https://citamo-xxxx.vercel.app`

---

## Opción 2: Railway.app

Railway ofrece hosting simple con PostgreSQL incluido.

### Paso 1: Crear cuenta y proyecto

1. Ve a [railway.app](https://railway.app)
2. Conecta tu GitHub
3. Crea nuevo proyecto
4. Selecciona tu repositorio

### Paso 2: Agregar PostgreSQL

1. Click "Add Service"
2. Selecciona "PostgreSQL"
3. Railway creará la base de datos automáticamente

### Paso 3: Configurar variables

En Railway dashboard, ve a tu proyecto y configura:
```
DATABASE_URL=... (automático de PostgreSQL)
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
```

### Paso 4: Deploy

Railway hace deploy automático cada vez que haces push a main.

---

## Opción 3: Docker (Cualquier servidor)

Para desplegar en tu propio servidor o cloud provider.

### Paso 1: Crear Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Paso 2: Crear docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: citamo
      POSTGRES_USER: citamo_user
      POSTGRES_PASSWORD: secure_password_here
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://citamo_user:secure_password_here@postgres:5432/citamo
      NEXT_PUBLIC_SUPABASE_URL: ${NEXT_PUBLIC_SUPABASE_URL}
      NEXT_PUBLIC_SUPABASE_ANON_KEY: ${NEXT_PUBLIC_SUPABASE_ANON_KEY}
    depends_on:
      - postgres

volumes:
  postgres_data:
```

### Paso 3: Build y ejecutar

```bash
docker-compose up --build
```

La aplicación estará en http://localhost:3000

---

## Opción 4: Render

Render maneja deployments automáticos con PostgreSQL.

### Paso 1: Crear cuenta

1. Ve a [render.com](https://render.com)
2. Conecta GitHub
3. Click "New +"

### Paso 2: Crear servicio Web

1. Selecciona "Web Service"
2. Conecta tu repositorio
3. Configura:
   - **Name**: citamo
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node

### Paso 3: Agregar base de datos

1. Click "New +"
2. Selecciona "PostgreSQL"
3. Configura nombre y conecta al Web Service

### Paso 4: Configurar variables

En el Web Service, ve a "Environment" y añade:
```
DATABASE_URL=postgresql://...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

---

## Base de Datos: Supabase (Recomendado)

### Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Click "New project"
3. Configura:
   - **Name**: Citamo
   - **Password**: Guardalo seguro
   - **Region**: Elige la más cercana

### Ejecutar schema

1. En Supabase dashboard → SQL Editor
2. Crea nueva query
3. Copia todo de `DATABASE_SCHEMA.sql`
4. Click "Run"

### Obtener credenciales

- Url: Settings → API → Project URL
- Anon Key: Settings → API → anon (public) key

---

## Base de Datos: PostgreSQL Local

Si prefieres usar tu propio PostgreSQL:

```bash
# Crear base de datos
createdb citamo

# Ejecutar schema
psql citamo -f DATABASE_SCHEMA.sql

# Verificar
psql citamo -c "\dt"  # List tables
```

---

## Checklists de Deployment

### Antes de deploy

- [ ] Variables de entorno configuradas
- [ ] Base de datos creada y poblada
- [ ] `.env.local` NOT en git
- [ ] Tests pasando: `npm test`
- [ ] Build exitoso: `npm run build`
- [ ] No hay console.log() en producción
- [ ] CORS configurado correctamente
- [ ] Email/SMS credentials (si aplica)

### Después de deploy

- [ ] Verificar todas las páginas cargan
- [ ] Dashboard funciona correctamente
- [ ] Booking funciona end-to-end
- [ ] Base de datos responde
- [ ] Formularios guardan datos
- [ ] Recordatorios se envían (si está implementado)
- [ ] No hay errores en logs

---

## Monitoring y Logs

### Vercel
```bash
vercel logs
```

### Railway
Dashboard → Logs tab

### Docker
```bash
docker-compose logs -f app
```

### Render
Logs en el dashboard

---

## Actualizar código

Una vez deployado, cada push a `main` dispara un redeploy automático.

```bash
# Hacer cambios
git add .
git commit -m "fix: descripción del cambio"
git push origin main

# Vercel/Railway/Render hará deploy automáticamente
```

---

## Troubleshooting

### Error: "Cannot connect to database"

1. Verifica `DATABASE_URL` en variables de entorno
2. Confirma base de datos está corriendo
3. Verifica firewall/networking
4. Prueba conexión manualmente:
   ```bash
   psql $DATABASE_URL
   ```

### Error: "Supabase keys not found"

1. Verifica `.env.local` tiene variables
2. En Vercel/Railway, configura en dashboard
3. Reinicia después de cambiar variables

### App no inicia

1. Verifica logs: `npm run dev`
2. Compila localmente: `npm run build`
3. Revisa console por errores
4. Verifica dependencias: `npm ci`

### Base de datos vacía

1. Verifica que schema fue ejecutado
2. Revisa que insertamos demo data
3. Ejecuta `DATABASE_SCHEMA.sql` de nuevo

---

## Seguridad en Producción

✅ **Hacer**:
- Usar HTTPS siempre
- Secrets en variables de entorno
- Rate limiting en API
- Input validation
- CORS restrictivo
- Backups regulares de BD

❌ **No hacer**:
- Secrets en git
- Código de producción en rama main
- Credenciales en logs
- SQL sin sanitizar
- Confiar en validación del cliente

---

## Performance

### Optimizaciones incluidas

- Next.js image optimization
- Code splitting automático
- CSS-in-JS con Tailwind
- API routes cacheadas

### Monitorear

- Lighthouse: `npm run build && npm start`
- Web Vitals en producción
- Database query times
- API response times

---

## Escalamiento futuro

Cuando crezcas, considera:

- Cache layer (Redis)
- CDN global
- Load balancing
- Separate API backend
- Message queue (para notificaciones)
- Search engine (Elasticsearch)

---

**Questions?** → support@citamo.com
