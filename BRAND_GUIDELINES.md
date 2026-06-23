# 🎨 CITAMO - Brand Guidelines

**Basado en Citamo Brandbook v1.0**

---

## 📌 Identidad de Marca

### Misión
**Simplificar la gestión de citas para que los profesionales puedan enfocarse en lo que hacen bien: atender a sus clientes.**

### Visión
**Ser la plataforma de agenda más usada en Latinoamérica. El lugar al que van todos los negocios cuando quieren crecer ordenados.**

### Promesa
**En menos de 5 minutos, tu negocio ya tiene agenda digital. Sin configuraciones complejas, sin soporte técnico, sin excusas.**

### Tagline
**Tu negocio, a tiempo.**

---

## 🎯 Concepto Central

> "Agenda tu negocio, conecta con tus clientes. Simple para todos."

---

## 🎨 Paleta de Colores

### Colores Primarios

| Nombre | Código | RGB | Uso |
|--------|--------|-----|-----|
| **Coral** (Primario) | `#FF6B6B` | rgb(255, 107, 107) | Botones principales, CTAs, identidad, links activos |
| **Coral Soft** | `#FF8585` | rgb(255, 133, 133) | Hover states, variaciones |
| **Coral Dark** | `#E55555` | rgb(229, 85, 85) | Estados presionados, active |

### Colores Secundarios

| Nombre | Código | RGB | Uso |
|--------|--------|-----|-----|
| **Teal/Mint** | `#43D9AD` | rgb(67, 217, 173) | Acentos, confirmaciones, salud, éxito |
| **Teal Soft** | `#6FE5C2` | rgb(111, 229, 194) | Hover states |
| **Teal Dark** | `#2BB896` | rgb(43, 184, 150) | Estados presionados |

### Superficies (Modo Oscuro)

| Nombre | Código | RGB | Uso |
|--------|--------|-----|-----|
| **Surface** | `#0B0B14` | rgb(11, 11, 20) | Fondo principal |
| **Card** | `#13131E` | rgb(19, 19, 30) | Cards, containers |
| **Hover** | `#1A1A2A` | rgb(26, 26, 42) | Estados hover |
| **Border** | `#1F1F32` | rgb(31, 31, 50) | Bordes, divisores |

### Tipografía (Oscuro)

| Nombre | Código | RGB | Uso |
|--------|--------|-----|-----|
| **Ink** | `#F5F5FF` | rgb(245, 245, 255) | Texto principal |
| **Ink Base** | `#FAFAFF` | rgb(250, 250, 255) | Texto en fondos oscuros |
| **Muted** | `#8888A0` | rgb(136, 136, 160) | Texto secundario |
| **Faint** | `#55556A` | rgb(85, 85, 106) | Texto terciario |

### Estados del Sistema

| Estado | Código | Uso |
|--------|--------|-----|
| **Success** | `#22C55E` | Confirmaciones, estados positivos |
| **Warning** | `#FBBF24` | Alertas, pendientes |
| **Danger** | `#EF4444` | Errores, cancelaciones |
| **Brand** | `#FF6B6B` | CTAs, elementos de marca |

---

## 🔤 Tipografía

### Familia Principal
**Plus Jakarta Sans**

- Humanista
- Sin serif (sans-serif)
- Legible en pantalla y impresión
- Fallback: Inter, system-ui

### Pesos Disponibles

| Peso | Valor | Uso |
|------|-------|-----|
| **Light** | 300 | Textos secundarios opcionales |
| **Regular** | 400 | Texto del cuerpo, párrafos |
| **Semibold** | 600 | Subtítulos, etiquetas |
| **Extrabold** | 800 | Headings, títulos principales |

### Jerarquía Tipográfica

```
H1 (Heading 1): Extrabold (800), 40px+
H2 (Heading 2): Extrabold (800), 28px
H3 (Heading 3): Semibold (600), 20px
H4 (Heading 4): Semibold (600), 18px
Body: Regular (400), 16px
Small: Regular (400), 14px
```

---

## 🔲 Componentes

### Botones

#### Botón Primario
- **Color de fondo**: Coral (#FF6B6B)
- **Color de texto**: Blanco
- **Borde redondeado**: 2xl (16px)
- **Padding**: 12px 24px
- **Hover**: Coral Dark (#E55555)
- **Transición**: 200ms

#### Botón Secundario
- **Color de fondo**: Card (#13131E)
- **Color de texto**: Ink (#F5F5FF)
- **Borde**: 1px Border (#1F1F32)
- **Borde redondeado**: 2xl (16px)
- **Padding**: 12px 24px
- **Hover**: Hover (#1A1A2A)

#### Botón Success
- **Color de fondo**: Success (#22C55E)
- **Color de texto**: Blanco
- **Borde redondeado**: 2xl (16px)
- **Padding**: 12px 24px
- **Hover**: opacity 90%

#### Botón Danger
- **Color de fondo**: Danger (#EF4444)
- **Color de texto**: Blanco
- **Borde redondeado**: 2xl (16px)
- **Padding**: 12px 24px
- **Hover**: opacity 90%

### Cards

- **Fondo**: Card (#13131E)
- **Borde**: 1px Border (#1F1F32)
- **Borde redondeado**: 2xl (16px)
- **Padding**: 24px
- **Hover**: Border se torna Coral, bg se torna Hover

### Badges de Estado

| Estado | Fondo | Texto | Uso |
|--------|-------|-------|-----|
| **Confirmada** | `#22C55E` 20% | `#22C55E` | Cita confirmada |
| **Pendiente** | `#FBBF24` 20% | `#FBBF24` | Espera confirmación |
| **En espera** | `#43D9AD` 20% | `#43D9AD` | Disponible pronto |
| **Disponible** | `#43D9AD` 20% | `#43D9AD` | Slot disponible |
| **Cancelada** | `#EF4444` 20% | `#EF4444` | Cita cancelada |

- **Padding**: 8px 12px
- **Borde redondeado**: xl (12px)
- **Font-weight**: Semibold (600)
- **Font-size**: 14px

### Inputs

- **Fondo**: Hover (#1A1A2A)
- **Borde**: 1px Border (#1F1F32)
- **Borde redondeado**: xl (12px)
- **Padding**: 12px 16px
- **Placeholder color**: Muted (#8888A0)
- **Focus**: Borde Coral (#FF6B6B)
- **Transición**: 150ms

---

## 🎭 Personalidad de Marca

### Valores

| Valor | Descripción |
|-------|-------------|
| **Cercano** | Habla como la gente. Sin tecnicismos, sin términos corporativos. El cliente debe sentir que Citamo fue hecho para ellos específicamente. |
| **Rápido** | Cada interacción debe ser la más corta posible. El usuario viene a agendar, no explorar. Respeta su tiempo siempre. |
| **Confiable** | Las citas llegan, los recordatorios funcionan, los datos están seguros. Citamo promete solo lo que puede cumplir. |
| **Universal** | No importa si tienes un nail studio o un consultorio dental. Citamo se adapta sin perder identidad ni coherencia. |
| **Simple** | La simplicidad no es ausencia de features — es cada feature en su lugar exacto. Sin ruido visual, sin opciones innecesarias. |
| **Humano** | Detrás de cada cita hay una persona. Los textos de Citamo reconocen eso. No somos un software — somos un puente. |

### Voz y Tono

#### ✅ HACER

- Lenguaje directo y sin rodeos
- Primera persona plural ("citamos", "gestionamos")
- Verbos de acción fuertes ("agenda", "confirma", "listo")
- Mensajes de éxito que celebran al usuario
- Español neutro latinoamericano
- Emojis con moderación en notificaciones
- Nombres propios del cliente en mensajes clave
- Mensajes empáticos en errores

#### ❌ NO HACER

- Jerga corporativa ("sinergia", "ecosistema digital")
- Mensajes de error agresivos o culpabilizantes
- Tecnicismos sin explicación
- Exceso de mayúsculas o signos de exclamación
- Promesas que no podemos cumplir
- Texto en voz pasiva innecesariamente
- Anglicismos cuando existe equivalente en español

### Ejemplos de Tono

**Error - NO hacer:**
> "Se produjo un error en el sistema. Por favor, intente nuevamente más tarde."

**Error - CORRECTO:**
> "Algo salió mal. Ya lo vemos — intenta de nuevo en un momento."

---

## 🎯 Rubros de Negocio Soportados

| Emoji | Rubro | Servicios típicos |
|-------|-------|------------------|
| 💅 | Nail Studio | Manicure, pedicure, uñas acrílicas, nail art |
| 🧘 | Pilates | Clases individuales y grupales, reformer |
| 🦷 | Dentista | Consultas, limpiezas, ortodoncia |
| 🏋 | Gym/Crossfit | Clases funcionales, entrenamiento personal |
| 🩺 | Consultorio | Médicos, psicólogos, nutriólogos |
| ✂ | Barbería | Cortes, barba, diseño, tratamientos |
| 💆 | Spa & Masajes | Masajes terapéuticos, tratamientos faciales |
| 🐾 | Veterinaria | Consultas, grooming, vacunas |
| 📸 | Fotógrafo | Sesiones de foto, eventos, retrato |

---

## 📐 Espaciado y Bordes

### Espaciado

- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **2xl**: 24px
- **3xl**: 32px

### Bordes Redondeados

- **sm**: 4px
- **md**: 8px
- **lg**: 12px (xl)
- **xl**: 16px (2xl)
- **2xl**: 20px (3xl)
- **full**: 9999px

---

## 🎬 Animaciones

- **Transiciones standard**: 200ms ease
- **Transiciones hover**: 150ms ease
- **Easing**: ease-in-out para cambios principales

### Ejemplos

```css
/* Hover de botón */
transition: background-color 200ms ease-in-out, border-color 200ms ease-in-out;

/* Fade de card */
transition: opacity 300ms ease-in-out, transform 300ms ease-in-out;
```

---

## 📱 Responsive Design

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

**Mobile first approach**: Diseña para mobile primero, luego expande a tablet y desktop.

---

## ✅ Do's (Hacer)

1. ✅ Usar coral (#FF6B6B) como color dominante en CTAs
2. ✅ Mantener espacios negativos alrededor del logo
3. ✅ Usar teal (#43D9AD) solo como acento complementario
4. ✅ Mantener Plus Jakarta Sans en todos los textos
5. ✅ Respetar peso 800 para displays y headings
6. ✅ Aplicar bordes redondeados del sistema (xl, 2xl, 3xl)
7. ✅ Usar textos cortos y directos
8. ✅ Incluir nombre del cliente en notificaciones
9. ✅ CTAs con verbo de acción ("Agendar", "Confirmar")
10. ✅ Mantener tono cálido pero profesional

---

## ❌ Don'ts (No Hacer)

1. ❌ Cambiar colores del logo o alterar proporciones
2. ❌ Usar coral y teal como fondos dominantes juntos
3. ❌ Mezclar tipografías ajenas al sistema
4. ❌ Usar gradientes en el logo (solo sólido)
5. ❌ Colocar logo sobre fondos de bajo contraste
6. ❌ Agregar sombras o efectos al isotipo
7. ❌ Usar violet, purple o colores competidores
8. ❌ Jerga técnica sin traducción al lenguaje cotidiano
9. ❌ Textos en mayúsculas sostenidas para énfasis
10. ❌ Mensajes genéricos sin personalización
11. ❌ CTAs vagos como "Click aquí" o "Ver más"
12. ❌ Exceso de emojis en contextos formales (salud, médico)

---

## 🔗 Uso en Diferentes Contextos

### Landing Page
- Jerarquía clara de contenido
- Llamadas a acción prominentes (coral)
- Beneficios antes de características
- Social proof y testimonios

### Dashboard
- Información importante visible sin scroll
- Acciones frecuentes accesibles
- Estadísticas con iconos y números
- Estados visuales claros

### Página de Reservas
- Flujo de pasos claro
- Validación en tiempo real
- Confirmación visual de selecciones
- Mensaje de éxito al final

### Notificaciones
- Emojis moderados
- Nombre del cliente
- Verbo de acción claro
- Urgencia apropiada

---

## 📸 Logo

### Variaciones

1. **Logo Completo**: Isotipo + nombre "Citamo"
2. **Isotipo**: Solo la "C" redondeada
3. **Logo Horizontal**: Para headers
4. **Logo Vertical**: Para sidebars

### Espacios Mínimos

- No comprimir logo en menos de 40px de ancho
- Espacio negativo mínimo: 8px alrededor

### Fondos Permitidos

- Fondos oscuros (sobre Surface, Card)
- Fondos claros (sobre blanco)
- NO sobre colores primarios (coral/teal)

---

## 🎓 Recursos

- **Font**: Plus Jakarta Sans
  - Enlace: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans
  - Pesos: 300, 400, 600, 800

- **Icons**: Lucide React
  - URL: https://lucide.dev
  - Cambiar tamaño y color según necesidad

---

## 📞 Preguntas sobre Brand?

- Email: brand@citamo.com
- Docs: [docs.citamo.com/brand](https://docs.citamo.com/brand)
- Slack: #brand en community

---

**Última actualización**: Junio 2025
**Brandbook versión**: 1.0
**Seguidor por**: Design & Product Team

Made with ❤️ for service businesses.
