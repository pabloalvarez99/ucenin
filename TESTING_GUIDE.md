# 🧪 Guía de Testeo Local - Ucenin

## 📋 Prerrequisitos

### 1. ✅ Servidor corriendo
- URL: **http://localhost:3008**
- Estado: ✅ Activo

### 2. ✅ Base de datos Supabase
- **IMPORTANTE**: Debes ejecutar el schema SQL antes de continuar
- Ve a: https://supabase.com/dashboard/project/vtrqgvavbuuaemrrglpf
- SQL Editor → Pega el contenido de `supabase-schema.sql` → Run

### 3. ✅ Variables de entorno
- NEXT_PUBLIC_SUPABASE_URL: ✅ Configurada
- NEXT_PUBLIC_SUPABASE_ANON_KEY: ✅ Configurada

## 🔬 Plan de Testeo Completo

### **PASO 1: Verificación Inicial** 
1. **Dashboard General**
   - Abre: http://localhost:3008/dashboard
   - ✅ Verifica que se muestre el panel de control
   - ✅ Debe mostrar "No hay sesión activa"

2. **Debug Page**
   - Abre: http://localhost:3008/debug
   - ✅ Connection Status debe ser: "✅ Supabase connection working"
   - ✅ Environment Variables: ambas deben estar "✅ Set"
   - ✅ Auth Status: "❌ No user logged in"

### **PASO 2: Test de Autenticación**

#### 2.1 Registro de Usuario
1. **Ir a Test Auth**
   - Abre: http://localhost:3008/test-auth
   - Email: `test-$(timestamp)@alumnos.ucn.cl`
   - Password: `password123`
   - Click: **"📝 Registrarse"**
   
2. **Verificar resultado**
   - ✅ Mensaje: "✅ Registro exitoso"
   - ✅ Estado debe cambiar a "✅ User: email@alumnos.ucn.cl"
   - 📝 **Anota el email usado para próximos tests**

#### 2.2 Login
1. **Usar las mismas credenciales**
   - Click: **"🔑 Iniciar Sesión"**
   - ✅ Mensaje: "✅ Login exitoso"
   - ✅ Debe redirigir automáticamente al chat

### **PASO 3: Test de Perfil**

1. **Setup de Username**
   - URL: http://localhost:3008/profile
   - Prueba username: `testuser$(número)`
   - ✅ Debe validar disponibilidad en tiempo real
   - ✅ Debe mostrar "✅ Username disponible"
   - Click: "Crear Perfil"
   - ✅ Debe redirigir a /chat

### **PASO 4: Test de Chat**

#### 4.1 Chat Test Page
1. **Ir a Chat Test**
   - URL: http://localhost:3008/test-chat
   - ✅ Debe mostrar: User: ✅ | Profile: ✅
   - ✅ Messages Status sin errores

2. **Enviar mensaje de prueba**
   - Mensaje: "Hola, este es un test!"
   - Click: "Send"
   - ✅ Debe aparecer en "Recent Messages"
   - ✅ Logs deben mostrar: "✅ Message sent successfully"

#### 4.2 Chat Principal
1. **Ir al Chat**
   - URL: http://localhost:3008/chat
   - ✅ Header debe mostrar: "Conectado como @testuser"
   - ✅ Mensajes anteriores deben aparecer

2. **Test de Real-time**
   - Envía varios mensajes
   - ✅ Deben aparecer inmediatamente
   - ✅ Auto-scroll debe funcionar
   - ✅ Timestamps correctos

### **PASO 5: Tests de Edge Cases**

#### 5.1 Validaciones de Email
1. **Emails inválidos**
   - `test@gmail.com` → ❌ "Solo se permiten correos @alumnos.ucn.cl"
   - `test@ucn.cl` → ❌ "Solo se permiten correos @alumnos.ucn.cl"
   - `test` → ❌ "Email inválido"

#### 5.2 Validaciones de Username
1. **Usernames inválidos**
   - `ab` → ❌ "Username debe tener al menos 3 caracteres"
   - `TEST USER` → ❌ "Username debe contener solo letras, números y guiones bajos"
   - `admin` → ❌ "Este username está reservado"

#### 5.3 Test de Logout
1. **Cerrar sesión**
   - En cualquier página autenticada
   - Click: "Salir"
   - ✅ Debe redirigir a landing page
   - ✅ Estado debe cambiar a "no autenticado"

### **PASO 6: Test Multi-usuario** (Opcional)

1. **Abrir ventana incógnita**
2. **Registrar segundo usuario**
3. **Chatear entre ambas ventanas**
4. **Verificar real-time sync**

## 📊 **Checklist Final**

### ✅ Funcionalidades Core
- [ ] Landing page se carga correctamente
- [ ] Registro funciona con correos UCN
- [ ] Login funciona correctamente  
- [ ] Setup de perfil funciona
- [ ] Chat envía mensajes
- [ ] Real-time funciona
- [ ] Logout funciona

### ✅ Validaciones
- [ ] Emails no-UCN son rechazados
- [ ] Usernames inválidos son rechazados
- [ ] Passwords cortos son rechazados
- [ ] Mensajes vacíos son rechazados

### ✅ UI/UX
- [ ] Loading states funcionan
- [ ] Error messages son claros
- [ ] Responsive design funciona
- [ ] Navegación es intuitiva

### ✅ Debug Tools
- [ ] `/debug` muestra información correcta
- [ ] `/test-auth` funciona completamente
- [ ] `/test-chat` funciona completamente
- [ ] `/dashboard` navega correctamente

## 🐛 **Posibles Problemas y Soluciones**

### Problema: "Connection Error"
**Solución**: Ejecutar SQL schema en Supabase

### Problema: "Invalid login credentials"  
**Solución**: Verificar que el usuario esté registrado y email confirmado

### Problema: "Username no disponible"
**Solución**: Usar un username diferente o verificar la tabla profiles

### Problema: Messages no cargan
**Solución**: Verificar políticas RLS en Supabase

## 🚀 **Si todo funciona correctamente**

¡Felicidades! El sistema está listo para:
1. **Deploy en Vercel**
2. **Uso en producción**
3. **Escalamiento a más usuarios**

## 📞 **Soporte**

Si encuentras algún problema:
1. Revisa la consola del navegador (F12)
2. Verifica los logs en las páginas de debug
3. Confirma que el SQL schema esté ejecutado
4. Verifica las variables de entorno

---
**Fecha de testeo**: $(date)
**Versión**: Ucenin v1.0
**Tester**: [Tu nombre]