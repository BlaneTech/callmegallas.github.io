"use client"

import { useState, useEffect, useTransition } from "react"
import { createClient } from "@/lib/supabase/client"
import { updateHero, upsertHeroBadge, deleteHeroBadge } from "@/lib/actions"
import { availableIcons } from "@/lib/icons"
import type { HeroData, HeroBadge } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, FieldTextarea, FieldSelect, SuccessMessage,
} from "../ui-parts"

export function HeroEditor() {
  const [hero, setHero] = useState<HeroData | null>(null)
  const [badges, setBadges] = useState<HeroBadge[]>([])
  const [editing, setEditing] = useState<"hero" | "badge" | null>(null)
  const [editBadge, setEditBadge] = useState<Partial<HeroBadge>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const [heroRes, badgesRes] = await Promise.all([
      supabase.from("hero").select("*").single(),
      supabase.from("hero_badges").select("*").order("sort_order"),
    ])
    if (heroRes.data) setHero(heroRes.data)
    if (badgesRes.data) setBadges(badgesRes.data)
  }

  useEffect(() => { load() }, [])

  function showSuccess(msg: string) {
    setSuccess(msg)
    setTimeout(() => setSuccess(""), 3000)
  }

  async function handleSaveHero() {
    if (!hero) return
    setSaving(true)
    try {
      await updateHero(hero)
      showSuccess("Hero mis a jour")
      setEditing(null)
    } catch (e: any) {
      alert(e.message)
    }
    setSaving(false)
  }

  async function handleSaveBadge() {
    setSaving(true)
    try {
      await upsertHeroBadge({
        ...(editBadge.id ? { id: editBadge.id } : {}),
        label: editBadge.label || "",
        icon_name: editBadge.icon_name || "Star",
        sort_order: editBadge.sort_order ?? badges.length,
      })
      await load()
      showSuccess(editBadge.id ? "Badge mis a jour" : "Badge ajoute")
      setEditing(null)
      setEditBadge({})
    } catch (e: any) {
      alert(e.message)
    }
    setSaving(false)
  }

  async function handleDeleteBadge(id: string) {
    if (!confirm("Supprimer ce badge ?")) return
    setDeletingId(id)
    try {
      await deleteHeroBadge(id)
      await load()
      showSuccess("Badge supprime")
    } catch (e: any) {
      alert(e.message)
    }
    setDeletingId(null)
  }

  if (!hero) return <div className="text-sm text-muted-foreground">Chargement...</div>

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      {/* Hero info */}
      {editing === "hero" ? (
        <FormWrapper title="Modifier le Hero" onSave={handleSaveHero} onCancel={() => setEditing(null)} saving={saving}>
          <FieldInput label="Nom" value={hero.name} onChange={(v) => setHero({ ...hero, name: v })} />
          <FieldInput label="Titre" value={hero.title} onChange={(v) => setHero({ ...hero, title: v })} />
          <FieldTextarea label="Headline" value={hero.headline} onChange={(v) => setHero({ ...hero, headline: v })} />
          <FieldTextarea label="Sous-titre" value={hero.subtitle} onChange={(v) => setHero({ ...hero, subtitle: v })} />
          <FieldInput label="Texte disponibilite" value={hero.availability_text} onChange={(v) => setHero({ ...hero, availability_text: v })} />
        </FormWrapper>
      ) : (
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-foreground">Informations Hero</h3>
            <button onClick={() => setEditing("hero")} className="text-xs text-primary hover:underline">Modifier</button>
          </div>
          <dl className="flex flex-col gap-2 text-sm">
            <div><dt className="text-muted-foreground">Nom</dt><dd className="text-foreground">{hero.name}</dd></div>
            <div><dt className="text-muted-foreground">Titre</dt><dd className="text-foreground">{hero.title}</dd></div>
            <div><dt className="text-muted-foreground">Headline</dt><dd className="text-foreground">{hero.headline}</dd></div>
          </dl>
        </div>
      )}

      {/* Badges */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Badges</h3>
          <AddButton label="Ajouter un badge" onClick={() => { setEditBadge({ sort_order: badges.length }); setEditing("badge") }} />
        </div>

        {editing === "badge" ? (
          <FormWrapper
            title={editBadge.id ? "Modifier le badge" : "Nouveau badge"}
            onSave={handleSaveBadge}
            onCancel={() => { setEditing(null); setEditBadge({}) }}
            saving={saving}
          >
            <FieldInput label="Label" value={editBadge.label || ""} onChange={(v) => setEditBadge({ ...editBadge, label: v })} />
            <FieldSelect label="Icone" value={editBadge.icon_name || "Star"} onChange={(v) => setEditBadge({ ...editBadge, icon_name: v })} options={availableIcons} />
            <FieldInput label="Ordre" type="number" value={String(editBadge.sort_order ?? 0)} onChange={(v) => setEditBadge({ ...editBadge, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {badges.map((badge) => (
              <ItemCard
                key={badge.id}
                title={badge.label}
                subtitle={`Icone: ${badge.icon_name}`}
                onEdit={() => { setEditBadge(badge); setEditing("badge") }}
                onDelete={() => handleDeleteBadge(badge.id)}
                deleting={deletingId === badge.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
