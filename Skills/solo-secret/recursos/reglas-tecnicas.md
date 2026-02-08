# Reglas Técnicas - Solo Secret

## Stack Tecnológico Recomendado
Este es el stack base para garantizar escalabilidad y privacidad.

### Frontend
- **Framework**: React Native (Expo).
- **Estilos**: Styled-components o Tailwind (via NativeWind).
- **Navegación**: React Navigation.
- **Estado**: Zustand (ligero) o TanStack Query.

### Backend
- **Runtime**: Node.js (Express o Fastify) / NestJS.
- **Base de Datos**: PostgreSQL (Supabase o Neon).
- **ORM**: Prisma.
- **Autenticación**: Supabase Auth (Anónimo + OAuth opcional).

---

## Arquitectura de Privacidad

### 1. Modelo de Datos
> **PRINCIPIO**: Nunca almacenar PII (Información de Identificación Personal) si no es estrictamente necesario.

**Tabla: Secretos**
- `id`: UUID (v4)
- `content`: TEXT (encriptado en reposo idealmente).
- `created_at`: TIMESTAMPTZ.
- `author_hash`: HASH unidireccional del ID de dispositivo (NO el ID real).
- `bg_color`: HEX (variación sutil del tema).

**Tabla: Reacciones**
- `secret_id`: UUID (Foreign Key).
- `reactor_hash`: HASH unidireccional.
- `emoji_type`: ENUM ('heart', 'hug', 'muscle', 'sad', 'sweat_smile', 'fire').

### 2. Seguridad
- **Rate Limiting**: Estricto por IP/Dispositivo para evitar spam.
- **Cifrado**: HTTPS siempre.
- **No Logs**: No guardar logs de IPs vinculadas a acciones de usuario.

### 3. Componentes Reutilizables
Cualquier componente nuevo debe ser **atómico** y residir en `src/components/ui`.
- `Button.tsx`
- `SecretCard.tsx`
- `EmojiPicker.tsx`
- `Input.tsx`

---

## Testing y Despliegue

### Testing
- **Unitario**: Jest para lógica de negocio (validaciones, formatters).
- **E2E**: Maestro o Detox para flujos críticos (Publicar, Scroll).
- **Snapshot**: Para componentes UI (asegurar consistencia visual).

### Deployment
- **CI/CD**: GitHub Actions.
- **Staging**: Ambiente idéntico a producción pero con datos semilla falsos.
- **Producción**: Vercel/Render/Railway + Supabase.
