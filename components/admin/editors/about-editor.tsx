"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { updateAbout, upsertAboutStat, deleteAboutStat } from "@/lib/actions"
import { availableIcons } from "@/lib/icons"
import type { AboutData, AboutStat } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, FieldTextarea, FieldSelect, SuccessMessage,
} from "../ui-parts"

export function AboutEditor() {
  const [about, setAbout] = useState<AboutData | null>(null)
  const [stats, setStats] = useState<AboutStat[]>([])
  const [editing, setEditing] = useState<"about" | "stat" | null>(null)
  const [editStat, setEditStat] = useState<Partial<AboutStat>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const [aboutRes, statsRes] = await Promise.all([
      supabase.from("about").select("*").single(),
      supabase.from("about_stats").select("*").order("sort_order"),
    ])
    if (aboutRes.data) setAbout(aboutRes.data)
    if (statsRes.data) setStats(statsRes.data)
  }

  useEffect(() => { load() }, [])

  function showSuccess(msg: string) {
    setSuccess(msg)
    setTimeout(() => setSuccess(""), 3000)
  }

  async function handleSaveAbout() {
    if (!about) return
    setSaving(true)
    try {
      await updateAbout(about)
      showSuccess("A propos mis a jour")
      setEditing(null)
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleSaveStat() {
    setSaving(true)
    try {
      await upsertAboutStat({
        ...(editStat.id ? { id: editStat.id } : {}),
        value: editStat.value || "",
        label: editStat.label || "",
        icon_name: editStat.icon_name || "Star",
        sort_order: editStat.sort_order ?? stats.length,
      })
      await load()
      showSuccess(editStat.id ? "Stat mise a jour" : "Stat ajoutee")
      setEditing(null)
      setEditStat({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteStat(id: string) {
    if (!confirm("Supprimer cette stat ?")) return
    setDeletingId(id)
    try { await deleteAboutStat(id); await load(); showSuccess("Stat supprimee") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  if (!about) return <div className="text-sm text-muted-foreground">Chargement...</div>

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      {editing === "about" ? (
        <FormWrapper title="Modifier A propos" onSave={handleSaveAbout} onCancel={() => setEditing(null)} saving={saving}>
          <FieldTextarea label="Heading" value={about.heading} onChange={(v) => setAbout({ ...about, heading: v })} rows={4} />
          <FieldTextarea label="Description" value={about.description} onChange={(v) => setAbout({ ...about, description: v })} rows={5} />
        </FormWrapper>
      ) : (
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-foreground">Textes A propos</h3>
            <button onClick={() => setEditing("about")} className="text-xs text-primary hover:underline">Modifier</button>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">{about.heading}</p>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Statistiques</h3>
          <AddButton label="Ajouter une stat" onClick={() => { setEditStat({ sort_order: stats.length }); setEditing("stat") }} />
        </div>

        {editing === "stat" ? (
          <FormWrapper title={editStat.id ? "Modifier la stat" : "Nouvelle stat"} onSave={handleSaveStat} onCancel={() => { setEditing(null); setEditStat({}) }} saving={saving}>
            <FieldInput label="Valeur" value={editStat.value || ""} onChange={(v) => setEditStat({ ...editStat, value: v })} placeholder="3+" />
            <FieldInput label="Label" value={editStat.label || ""} onChange={(v) => setEditStat({ ...editStat, label: v })} placeholder="Annees d'experience" />
            <FieldSelect label="Icone" value={editStat.icon_name || "Star"} onChange={(v) => setEditStat({ ...editStat, icon_name: v })} options={availableIcons} />
            <FieldInput label="Ordre" type="number" value={String(editStat.sort_order ?? 0)} onChange={(v) => setEditStat({ ...editStat, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {stats.map((stat) => (
              <ItemCard key={stat.id} title={`${stat.value} - ${stat.label}`} subtitle={`Icone: ${stat.icon_name}`} onEdit={() => { setEditStat(stat); setEditing("stat") }} onDelete={() => handleDeleteStat(stat.id)} deleting={deletingId === stat.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
