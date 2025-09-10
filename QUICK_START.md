# ⚡ Quick Start - Ucenin

## 🚀 Para empezar AHORA (5 minutos)

### ✅ PASO 1: Configurar Supabase Database
1. **Ve a**: https://supabase.com/dashboard/project/vtrqgvavbuuaemrrglpf
2. **SQL Editor** → Pega y ejecuta el contenido de `supabase-schema.sql`
3. **✅ Verificar**: Las tablas `profiles` y `messages` deben aparecer

### ✅ PASO 2: Verificar que el servidor esté corriendo
- **URL local**: http://localhost:3008
- **Estado**: Debe mostrar la landing page de Ucenin

### ✅ PASO 3: Ejecutar Auto-Test
1. **Ve a**: http://localhost:3008/auto-test  
2. **Click**: "🚀 Ejecutar Todos los Tests"
3. **Verificar**: Todos los tests deben pasar ✅

### ✅ PASO 4: Test manual rápido
1. **Registro**: http://localhost:3008/test-auth
   - Email: `tu-nombre@alumnos.ucn.cl`
   - Password: `password123`
   - Click: "Registrarse"

2. **Login**: Usar las mismas credenciales
   - Click: "Iniciar Sesión"

3. **Chat**: Debe redirigir automáticamente
   - Configurar username
   - Enviar un mensaje de prueba

## 🎯 URLs importantes

| Página | URL | Propósito |
|--------|-----|-----------|
| 🏠 **Landing** | http://localhost:3008/ | Página principal |
| 🔑 **Auth** | http://localhost:3008/auth | Login/Registro real |
| 💬 **Chat** | http://localhost:3008/chat | Chat principal |
| 🎛️ **Dashboard** | http://localhost:3008/dashboard | Panel de navegación |
| 🤖 **Auto-Test** | http://localhost:3008/auto-test | Tests automáticos |
| 🔧 **Debug** | http://localhost:3008/debug | Debug manual |
| 🧪 **Test Auth** | http://localhost:3008/test-auth | Test de auth manual |

## ✅ Checklist de 2 minutos

- [ ] ¿Supabase SQL ejecutado? → Ve a auto-test para verificar
- [ ] ¿Servidor corriendo? → http://localhost:3008 debe abrir
- [ ] ¿Tests pasando? → http://localhost:3008/auto-test debe ser todo verde
- [ ] ¿Registro funciona? → Prueba con email @alumnos.ucn.cl
- [ ] ¿Chat funciona? → Envía un mensaje y verifica que aparezca

## 🆘 Si algo falla

### Error: "Connection Error"
```bash
# Ve a http://localhost:3008/debug
# Debe decir "✅ Supabase connection working"
# Si no, ejecuta el SQL schema en Supabase
```

### Error: Tests fallan
```bash
# Ve a http://localhost:3008/auto-test
# Revisa los logs detallados
# La mayoría de errores son por falta de SQL schema
```

### Error: No conecta
```bash
# Verifica que el servidor esté corriendo
cd ucenin
npm run dev
# Debe decir "Ready in Xs" y mostrar la URL
```

## 🚀 Deploy en Vercel (opcional)

Si quieres deployar a producción:

1. **Push a GitHub**
2. **Import en Vercel**: https://vercel.com
3. **Agregar variables de entorno**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. **Deploy automático** ✅

## 📱 Demo rápido para mostrar

1. **Abrir**: http://localhost:3008/dashboard
2. **Registrar usuario** con tu email UCN
3. **Configurar username**: Ejemplo "admin_ucn"
4. **Enviar mensaje**: "¡Hola UCN! 👋"
5. **Mostrar real-time**: Abrir otra ventana incógnita, registrar otro usuario, ver que los mensajes aparecen instantáneamente

---

## 🎉 ¡Listo!

Si todos los checkboxes están marcados, **Ucenin está completamente funcional** y listo para:

- ✅ **Uso local** inmediato
- ✅ **Deploy en producción**  
- ✅ **Demo a stakeholders**
- ✅ **Onboarding de usuarios UCN**

**Tiempo total de setup**: ~5 minutos
**Stack**: Next.js 14 + Supabase + Vercel
**Estado**: 🟢 Producción Ready