# 🚀 Guía de Deployment - Ucenin

## 📋 Resumen del Proyecto

**Ucenin** es una plataforma de chat en tiempo real desarrollada específicamente para estudiantes de la Universidad Católica del Norte (UCN). Solo permite el registro con correos institucionales @alumnos.ucn.cl.

### 🛠️ Stack Tecnológico
- **Frontend**: Next.js 14 + TypeScript + TailwindCSS
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **Deploy**: Vercel
- **Autenticación**: Supabase Auth con restricción de dominio

## 🗄️ Configuración de Base de Datos

### 1. Crear proyecto en Supabase
1. Ve a: https://supabase.com/dashboard
2. Crear nuevo proyecto
3. Guarda las credenciales (URL y ANON_KEY)

### 2. Ejecutar Schema SQL
**IMPORTANTE**: Ejecuta este SQL en el SQL Editor de Supabase:

```sql
-- Contenido del archivo supabase-schema.sql
-- (Todo el contenido del archivo que ya creamos)
```

### 3. Configurar Authentication
1. Ve a **Authentication > Settings**
2. **Site URL**: Agrega tu dominio de producción
3. **Email confirmations**: Opcional (desactiva para testing)

## 🌐 Deploy en Vercel

### Método 1: Automático via GitHub
1. **Push a GitHub**
   ```bash
   git add .
   git commit -m "Deploy Ucenin v1.0"
   git push origin main
   ```

2. **Conectar en Vercel**
   - Ve a https://vercel.com
   - "Import Project" → Conecta tu repo
   - Vercel detecta automáticamente Next.js

3. **Variables de Entorno**
   En Vercel Dashboard → Settings → Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://vtrqgvavbuuaemrrglpf.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

### Método 2: CLI de Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

## 🔧 Configuración Post-Deploy

### 1. Verificar URLs
- **Producción**: https://tu-app.vercel.app
- **Staging**: Configurable en Vercel

### 2. Configurar dominios personalizados (opcional)
- En Vercel Dashboard → Settings → Domains
- Agregar: `chat.ucn.cl` o similar

### 3. Configurar redirects de Supabase
En Supabase Dashboard → Authentication → Settings:
- **Site URL**: https://tu-app.vercel.app
- **Redirect URLs**: https://tu-app.vercel.app/auth/callback

## 🧪 Testing en Producción

### 1. Tests automáticos
- Visita: `https://tu-app.vercel.app/auto-test`
- Ejecutar suite completa de tests
- Verificar que todos pasen

### 2. Tests manuales
- Registro con email @alumnos.ucn.cl
- Login y logout
- Chat en tiempo real
- Validaciones de seguridad

## 📊 Monitoreo y Analytics

### 1. Supabase Dashboard
- **Database**: Monitorear tablas y queries
- **Auth**: Usuarios registrados y sesiones activas
- **API**: Uso de API y rate limits

### 2. Vercel Analytics
- **Performance**: Core Web Vitals
- **Traffic**: Visitas y páginas populares
- **Errors**: 404s y errores de servidor

## 🔒 Seguridad en Producción

### 1. Configuraciones importantes
- ✅ Row Level Security (RLS) habilitado
- ✅ Políticas de acceso configuradas
- ✅ Headers de seguridad (ya configurados en next.config.mjs)
- ✅ Validación de dominio @alumnos.ucn.cl

### 2. Variables de entorno
- ❌ **NUNCA** commitear .env.local
- ✅ Solo usar variables NEXT_PUBLIC_ para el frontend
- ✅ Rotar keys periódicamente

## 📈 Escalabilidad

### Límites actuales (Supabase Free Tier):
- **Database**: 500MB
- **Auth**: 50,000 MAU (Monthly Active Users)
- **Realtime**: 200 concurrent connections
- **Bandwidth**: 5GB

### Para escalar:
1. **Upgrade Supabase Plan**: Pro ($25/mes) para más recursos
2. **CDN**: Vercel maneja automáticamente
3. **Database indexing**: Optimizar queries si es necesario

## 🛠️ Mantenimiento

### 1. Updates regulares
```bash
npm update
npm audit fix
```

### 2. Backup de base de datos
- Supabase hace backups automáticos
- Para backups manuales: Dashboard → Settings → Database

### 3. Logs y debugging
- **Vercel**: Functions logs
- **Supabase**: Database logs y query performance

## 🆘 Troubleshooting

### Problemas comunes:

#### 1. "Connection Error" en producción
- ✅ Verificar variables de entorno en Vercel
- ✅ Verificar URLs en Supabase settings

#### 2. Auth no funciona
- ✅ Site URL correcto en Supabase
- ✅ Redirect URLs configurados
- ✅ Email confirmations configurado

#### 3. Chat no actualiza en tiempo real
- ✅ Verificar que la tabla `messages` esté en realtime publication
- ✅ Verificar conexión de red del usuario

#### 4. Performance lento
- ✅ Optimizar imágenes con Next.js Image
- ✅ Verificar Core Web Vitals en Vercel
- ✅ Considerar lazy loading

## 📞 Soporte y Contacto

### Para desarrolladores:
- **Documentación**: Este README y archivos de docs
- **Debug pages**: `/debug`, `/test-auth`, `/auto-test`
- **Logs**: Vercel Dashboard y Supabase Dashboard

### Para usuarios finales:
- **Soporte UCN**: Contactar administradores de IT
- **Problemas técnicos**: Reportar via GitHub Issues

## 🎯 Próximos pasos (Roadmap)

### V1.1 - Mejoras UX
- [ ] Notificaciones push
- [ ] Emojis y reactions
- [ ] Temas dark/light

### V1.2 - Funcionalidades
- [ ] Canales/grupos por carrera
- [ ] Archivos adjuntos
- [ ] Moderación automática

### V1.3 - Administración
- [ ] Panel admin
- [ ] Analytics avanzados
- [ ] Moderadores por facultad

---

## ✅ Checklist Pre-Deploy

- [ ] SQL schema ejecutado en Supabase
- [ ] Variables de entorno configuradas
- [ ] Tests automáticos pasando
- [ ] Build local exitoso
- [ ] Dominio configurado (si aplica)
- [ ] Site URL actualizado en Supabase
- [ ] Tests manuales completados

**¡Una vez completado este checklist, Ucenin estará listo para producción!** 🚀