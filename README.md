# 🔐 Login con Supabase Auth

Demo Ionic Angular — registro, inicio de sesión, página protegida y cerrar sesión, con Supabase Auth (email + contraseña). No necesita tabla: usa el sistema de usuarios de Supabase (`auth.users`).

## 1. Instalar y correr

```bash
npm install
ionic serve
```

## 2. Configurar Supabase

1. Crear un proyecto en https://supabase.com
2. Hacer clic en el botón **Connect** → pestaña `.env.local` → copiar **Project URL** y **Publishable key** (`sb_publishable_…`) y pegarlas en `src/environments/environment.ts`
3. **Importante para la clase:** Authentication → Providers → Email → **desactivar "Confirm email"**, así el registro inicia sesión al tiro (sin revisar el correo)

> En producción se deja "Confirm email" activado.

## Cómo se conecta con RLS

Una vez logueado, `auth.uid()` tiene el id del usuario. Con eso, las policies de RLS pueden decir `auth.uid() = user_id` y dejar que cada usuario toque solo lo suyo.
