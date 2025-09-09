# Ucenin - Chat para estudiantes UCN

Ucenin es una plataforma de chat en tiempo real diseñada exclusivamente para estudiantes de la Universidad Católica del Norte (UCN). Solo acepta registros con correos institucionales @alumnos.ucn.cl.

## 🚀 Características

- **Autenticación exclusiva UCN**: Solo correos @alumnos.ucn.cl
- **Chat en tiempo real**: Mensajes instantáneos con Supabase Realtime
- **Interfaz moderna**: Diseño responsive con TailwindCSS
- **Perfiles personalizables**: Username único para cada usuario
- **TypeScript**: Código type-safe y mantenible

## 🛠️ Tecnologías

- **Frontend**: Next.js 14 con App Router, React, TypeScript
- **Estilos**: TailwindCSS
- **Backend**: Supabase (Base de datos, Autenticación, Realtime)
- **Deploy**: Vercel

## 📋 Requisitos previos

- Node.js 18+ 
- npm o yarn
- Cuenta de Supabase
- Cuenta de Vercel (para deploy)

## 🔧 Instalación y configuración local

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd ucenin
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Copia `.env.example` a `.env.local` y completa las variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Actualiza `.env.local` con tus credenciales de Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Configurar la base de datos**
   
   En el panel de Supabase, ejecuta el archivo `supabase-schema.sql` que incluye:
   - Creación de tablas `profiles` y `messages`
   - Configuración de Row Level Security (RLS)
   - Políticas de seguridad
   - Trigger para realtime

5. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:3000`

## 🗄️ Esquema de Base de Datos

### Tabla `profiles`
- `id` (uuid): Foreign key a auth.users
- `username` (text): Username único del usuario
- `created_at` (timestamp): Fecha de creación
- `updated_at` (timestamp): Fecha de última actualización

### Tabla `messages`
- `id` (uuid): ID único del mensaje
- `user_id` (uuid): Foreign key a auth.users
- `content` (text): Contenido del mensaje
- `created_at` (timestamp): Fecha de creación

## 🚀 Deploy en Vercel

### Configuración automática

1. **Conectar con GitHub**
   - Push tu código a un repositorio de GitHub
   - Ve a [Vercel](https://vercel.com) e importa tu proyecto

2. **Variables de entorno**
   
   En el panel de Vercel, agrega las siguientes variables de entorno:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy**
   - Vercel detectará automáticamente que es un proyecto Next.js
   - El deploy se ejecutará automáticamente

### Configuración manual

Si prefieres configurar manualmente:

```bash
npm install -g vercel
vercel login
vercel --prod
```

## 📁 Estructura del proyecto

```
ucenin/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── auth/              # Autenticación
│   │   ├── chat/              # Chat principal
│   │   ├── profile/           # Configuración de perfil
│   │   ├── layout.tsx         # Layout principal
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   └── ui/               # Componentes reutilizables
│   ├── hooks/                # React hooks personalizados
│   ├── lib/                  # Utilidades
│   ├── types/                # Definiciones TypeScript
│   └── utils/
│       └── supabase/         # Configuración Supabase
├── public/                   # Archivos estáticos
├── middleware.ts            # Middleware de autenticación
├── supabase-schema.sql      # Esquema de base de datos
└── vercel.json             # Configuración de Vercel
```

## 🔐 Seguridad

- **Validación de dominio**: Solo acepta @alumnos.ucn.cl
- **Row Level Security**: Configurado en todas las tablas
- **Middleware de autenticación**: Protege rutas sensibles
- **Sanitización**: Validación de datos de entrada

## 📱 Uso de la aplicación

1. **Registro**: Usa tu correo @alumnos.ucn.cl
2. **Verificación**: Verifica tu email (si está habilitado en Supabase)
3. **Configuración**: Elige tu username único
4. **Chat**: ¡Comienza a chatear con otros estudiantes UCN!

## 🛠️ Scripts disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run start` - Servidor de producción
- `npm run lint` - Linter
- `npm run lint:fix` - Fix automático de linting
- `npm run type-check` - Verificación de tipos

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 👥 Equipo

Desarrollado para la comunidad estudiantil de la Universidad Católica del Norte.

## 🐛 Reportar problemas

Si encuentras algún problema, por favor:
1. Verifica que no esté ya reportado en Issues
2. Crea un nuevo Issue con descripción detallada
3. Incluye pasos para reproducir el problema

## 📞 Soporte

Para soporte y preguntas:
- GitHub Issues para bugs y features
- Discusiones para preguntas generales

---

**Nota**: Esta aplicación es exclusiva para estudiantes UCN con correos @alumnos.ucn.cl verificados.
