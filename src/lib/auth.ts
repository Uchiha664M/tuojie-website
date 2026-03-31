import { insforge } from "./insforge";
import type { UserSchema } from "@insforge/sdk";

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
  role?: "jobseeker" | "employer";
  avatar_url?: string;
};

function mapUser(u: UserSchema): AuthUser {
  return {
    id: u.id,
    email: u.email,
    name: u.profile?.name || undefined,
    role: (u.profile as Record<string, unknown>)?.role as AuthUser["role"],
    avatar_url: u.profile?.avatar_url || undefined,
  };
}

/**
 * Sign up a new user with email + password
 */
export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await insforge.auth.signUp({ email, password, name });
  if (error) throw error;
  return data;
}

/**
 * Sign in with email + password
 */
export async function signIn(email: string, password: string) {
  const { data, error } = await insforge.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

/**
 * Sign in with OAuth provider
 */
export async function signInWithOAuth(provider: "google" | "github") {
  const { data, error } = await insforge.auth.signInWithOAuth({
    provider,
    redirectTo: typeof window !== "undefined" ? `${window.location.origin}/` : undefined,
  });
  if (error) throw error;
  return data;
}

/**
 * Sign out the current user
 */
export async function signOut() {
  const { error } = await insforge.auth.signOut();
  if (error) throw error;
}

/**
 * Get the currently authenticated user
 */
export async function getUser(): Promise<AuthUser | null> {
  const { data, error } = await insforge.auth.getCurrentUser();
  if (error || !data?.user) return null;
  return mapUser(data.user);
}

/**
 * Update user profile via InsForge auth.setProfile
 */
export async function updateProfile(updates: Partial<Pick<AuthUser, "name" | "role" | "avatar_url">>) {
  const { data, error } = await insforge.auth.setProfile(updates);
  if (error) throw error;
  return data;
}
