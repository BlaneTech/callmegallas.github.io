"use server"

import { cookies } from "next/headers"

export async function loginAction(password: string): Promise<{ success: boolean; error?: string }> {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) {
    return { success: false, error: "Mot de passe admin non configure." }
  }

  if (password !== adminPassword) {
    return { success: false, error: "Mot de passe incorrect." }
  }

  const secret = process.env.ADMIN_SESSION_SECRET || "fallback-secret"
  const token = Buffer.from(`admin:${secret}:${Date.now()}`).toString("base64")

  const cookieStore = await cookies()
  cookieStore.set("admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 24 hours
  })

  return { success: true }
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete("admin_session")
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")
  if (!session) return false

  try {
    const decoded = Buffer.from(session.value, "base64").toString("utf-8")
    const secret = process.env.ADMIN_SESSION_SECRET || "fallback-secret"
    return decoded.startsWith(`admin:${secret}:`)
  } catch {
    return false
  }
}
