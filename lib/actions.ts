"use server"

import { createClient } from "@/lib/supabase/server"
import { isAdminAuthenticated } from "@/lib/admin-auth"
import { revalidatePath } from "next/cache"

async function requireAdmin() {
  const authed = await isAdminAuthenticated()
  if (!authed) throw new Error("Non autorise")
}

// ─── Hero ────────────────────────────────────────────────────────────

export async function updateHero(data: {
  headline: string
  subtitle: string
  name: string
  title: string
  availability_text: string
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase
    .from("hero")
    .upsert({ id: 1, ...data, updated_at: new Date().toISOString() })
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertHeroBadge(data: {
  id?: string
  label: string
  icon_name: string
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("hero_badges").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteHeroBadge(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("hero_badges").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

// ─── About ───────────────────────────────────────────────────────────

export async function updateAbout(data: { heading: string; description: string }) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase
    .from("about")
    .upsert({ id: 1, ...data, updated_at: new Date().toISOString() })
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertAboutStat(data: {
  id?: string
  value: string
  label: string
  icon_name: string
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("about_stats").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteAboutStat(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("about_stats").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

// ─── Experiences ─────────────────────────────────────────────────────

export async function upsertExperience(data: {
  id?: string
  period: string
  role: string
  company: string
  location: string
  description: string
  tasks: string[]
  tags: string[]
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("experiences").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteExperience(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("experiences").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

// ─── Skills ──────────────────────────────────────────────────────────

export async function upsertSkillGroup(data: {
  id?: string
  title: string
  description: string
  icon_name: string
  items: string[]
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("skill_groups").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteSkillGroup(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("skill_groups").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertSoftSkill(data: {
  id?: string
  label: string
  icon_name: string
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("soft_skills").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteSoftSkill(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("soft_skills").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

// ─── Education ───────────────────────────────────────────────────────

export async function upsertEducation(data: {
  id?: string
  period: string
  title: string
  subtitle?: string | null
  institution: string
  location: string
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("education").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteEducation(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("education").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertLanguage(data: {
  id?: string
  language: string
  level: string
  percent: number
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("languages").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteLanguage(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("languages").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertInterest(data: {
  id?: string
  label: string
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("interests").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteInterest(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("interests").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

// ─── Contact ─────────────────────────────────────────────────────────

export async function updateContact(data: {
  heading: string
  description: string
  location_text: string
  location_subtitle: string
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase
    .from("contact")
    .upsert({ id: 1, ...data, updated_at: new Date().toISOString() })
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function upsertContactLink(data: {
  id?: string
  label: string
  href: string
  icon_name: string
  subtitle: string
  external: boolean
  sort_order: number
}) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("contact_links").upsert(data)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}

export async function deleteContactLink(id: string) {
  await requireAdmin()
  const supabase = await createClient()
  const { error } = await supabase.from("contact_links").delete().eq("id", id)
  if (error) throw new Error(error.message)
  revalidatePath("/", "layout")
}
