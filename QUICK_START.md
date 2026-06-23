# ⚡ Quick Start - CITAMO

**Empieza en 5 minutos**

```bash
# 1. Instalar
cd citamo-demo
npm install

# 2. Base de datos (elige una)
# Opción A: Supabase (recomendado)
# - Ve a supabase.com → New Project
# - SQL Editor → New Query
# - Copia DATABASE_SCHEMA.sql → Pega → Run

# Opción B: PostgreSQL local
psql citamo -f DATABASE_SCHEMA.sql

# 3. Configurar credenciales
cp .env.example .env.local
# Edita .env.local con tus URLs y keys

# 4. Ejecutar
npm run dev

# 5. Abre en navegador
# http://localhost:3000
```

---

## 📖 Archivos Importantes

| Archivo | Lee esto si... |
|---------|----------------|
| `INSTALLATION.md` | Necesitas pasos detallados |
| `README.md` | Quieres conocer todo |
| `BRAND_GUIDELINES.md` | Necesitas información de diseño |
| `DEPLOYMENT.md` | Quieres subir a producción |
| `DATABASE_SCHEMA.sql` | Necesitas crear tablas |

---

## 🌐 URLs

- **Landing**: http://localhost:3000
- **Reservar**: http://localhost:3000/reservar
- **Admin**: http://localhost:3000/admin

---

## 🛠️ Tecnología

Next.js 14 + TypeScript + Tailwind + Supabase

---

## 🎨 Colores Citamo

```
Coral:  #FF6B6B (principal)
Teal:   #43D9AD (secundario)
```

---

**¿Problemas?** Ver `README.md` → Troubleshooting

