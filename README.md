# 🎓 Ucenin - Plataforma de Chat UCN

Una plataforma de chat en tiempo real exclusiva para estudiantes de la Universidad Católica del Norte (UCN). Desarrollada con Next.js 14, Supabase y TypeScript.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-green?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-blue?style=flat-square&logo=tailwindcss)

## ✨ Características Principales

- 🔐 **Autenticación Exclusiva**: Solo emails @alumnos.ucn.cl
- 💬 **Chat en Tiempo Real**: Mensajería instantánea con Supabase Realtime
- 👤 **Gestión de Perfiles**: Sistema de usernames únicos
- 🛡️ **Seguridad RLS**: Row Level Security para protección de datos
- 📱 **Diseño Responsivo**: Optimizado para desktop y móvil
- ⚡ **Performance**: Server-side rendering y optimización de imágenes
- 🧪 **Testing**: Suite completa de pruebas unitarias e integración

## 🏗️ Arquitectura del Sistema

```
src/
├── app/                    # App Router de Next.js 14
│   ├── auth/              # Página de autenticación
│   ├── chat/              # Chat principal
│   ├── profile/           # Gestión de perfil
│   ├── dashboard/         # Panel de administración
│   └── (testing)/         # Páginas de testing y debug
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes base (Button, Input, etc.)
│   └── layout/           # Componentes de layout
├── hooks/                # Custom React hooks
│   ├── useAuth.ts        # Gestión de autenticación
│   ├── useMessages.ts    # Gestión de mensajes
│   └── useToast.ts       # Sistema de notificaciones
├── lib/                  # Utilidades y configuración
│   ├── auth.ts           # Validaciones de autenticación
│   ├── utils.ts          # Funciones utilitarias
│   └── constants.ts      # Constantes globales
├── types/                # Definiciones de TypeScript
└── utils/supabase/       # Cliente de Supabase
```

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** 18.x o superior
- **npm** o **pnpm**
- Cuenta en **Supabase**

### 1. Clonar el repositorio

```bash
git clone [repository-url]
cd ucenin
```

### 2. Instalar dependencias

```bash
npm install
# o
pnpm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` con las siguientes variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: For additional security
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Configurar la base de datos

Ejecuta el siguiente SQL en tu consola de Supabase:

```sql
-- Crear tabla de perfiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Crear tabla de mensajes
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Habilitar Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Políticas de seguridad para profiles
CREATE POLICY "Users can view all profiles" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Políticas de seguridad para messages
CREATE POLICY "Users can view all messages" ON messages
  FOR SELECT USING (true);

CREATE POLICY "Users can insert own messages" ON messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Habilitar Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE profiles;
```

### 5. Ejecutar en desarrollo

```bash
npm run dev
# o
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🧪 Testing

El proyecto incluye una suite completa de pruebas:

### Ejecutar todas las pruebas

```bash
npm run test
```

### Ejecutar pruebas con cobertura

```bash
npm run test:coverage
```

### Ejecutar pruebas en modo watch

```bash
npm run test:watch
```

### Testing Automático

Visita `/auto-test` para ejecutar la suite automática de pruebas del sistema.

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linter ESLint
npm run lint:fix     # Fix automático de linting
npm run type-check   # Verificación de tipos TypeScript

# Testing
npm run test         # Ejecutar pruebas
npm run test:watch   # Pruebas en modo watch
npm run test:coverage # Cobertura de pruebas

# Análisis
npm run build:analyze # Análisis del bundle
```

## 📦 Dependencias Principales

### Producción
- **Next.js 14**: Framework React con App Router
- **React 18**: Librería de UI
- **TypeScript 5**: Tipado estático
- **Supabase**: Backend-as-a-Service (Auth + Database + Realtime)
- **Tailwind CSS 3**: Framework CSS utilitario
- **date-fns**: Manejo de fechas
- **clsx & tailwind-merge**: Gestión de clases CSS

### Desarrollo
- **Jest & Testing Library**: Framework de testing
- **ESLint**: Linting de código
- **PostCSS**: Procesamiento de CSS

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard de Vercel
3. Deploy automático en cada push

### Variables de entorno de producción

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
```

### Build manual

```bash
npm run build
npm run start
```

## 🛠️ Configuración de Supabase

### Configuración de Authentication

1. Ve a Authentication > Settings en tu dashboard de Supabase
2. Configura Site URL: `https://tu-dominio.com`
3. Agrega Redirect URLs si es necesario
4. Configura email templates para confirmación

### Configuración de Realtime

1. Ve a Settings > API en Supabase
2. Asegúrate de que Realtime esté habilitado
3. Verifica que las tablas `messages` y `profiles` estén en la publicación `supabase_realtime`

## 🔐 Seguridad

- **Row Level Security (RLS)** habilitado en todas las tablas
- **Validación de dominio** @alumnos.ucn.cl estricta
- **Sanitización de inputs** en todas las entradas de usuario
- **Políticas de Supabase** para control de acceso granular
- **HTTPS** forzado en producción
- **Variables de entorno** para credenciales sensibles

## 🐛 Debugging

### Páginas de desarrollo disponibles:

- `/debug` - Información del sistema y configuración
- `/status` - Estado de servicios (DB, Auth, Realtime)
- `/auto-test` - Suite automática de tests del sistema
- `/test-auth` - Probador de autenticación
- `/test-chat` - Probador de chat

### Logs comunes

```bash
# Ver logs de Supabase en tiempo real
supabase logs --project-ref your-project-ref

# Ver logs de Next.js
npm run dev -- --debug
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear branch de feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

### Estándares de código

- **ESLint** para linting
- **TypeScript** estricto habilitado
- **Commits convencionales**
- **Tests** requeridos para nuevas funcionalidades

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte

¿Problemas o preguntas?

1. Revisa la documentación
2. Verifica las páginas de debug (`/debug`, `/status`)
3. Ejecuta los tests automáticos (`/auto-test`)
4. Crea un issue en el repositorio

---

**Desarrollado para la comunidad estudiantil de la Universidad Católica del Norte** 🎓