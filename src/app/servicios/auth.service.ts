import { Injectable } from "@angular/core";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "./supabase.client";

@Injectable({ providedIn: "root" })
export class AuthService {
  // Crear una cuenta nueva (email + contraseña).
  async registrarse(email: string, password: string) {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  }

  // Iniciar sesión con una cuenta existente.
  async ingresar(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  // Cerrar sesión.
  async salir() {
    await supabase.auth.signOut();
  }

  // La sesión actual (o null si no hay).
  async sesion(): Promise<Session | null> {
    const { data } = await supabase.auth.getSession();
    return data.session;
  }

  // El usuario logueado (o null).
  async usuario(): Promise<User | null> {
    const { data } = await supabase.auth.getUser();
    return data.user;
  }

  // Escuchar cambios de sesión (login / logout). Devuelve cómo cancelar.
  alCambiar(callback: (sesion: Session | null) => void): () => void {
    const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => callback(sesion));
    return () => data.subscription.unsubscribe();
  }
}
