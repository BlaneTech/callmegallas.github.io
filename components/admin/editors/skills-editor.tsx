"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { upsertSkillGroup, deleteSkillGroup, upsertSoftSkill, deleteSoftSkill } from "@/lib/actions"
import { availableIcons } from "@/lib/icons"
import type { SkillGroup, SoftSkill } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, FieldTextarea, FieldSelect, SuccessMessage,
} from "../ui-parts"
import { Plus, X } from "lucide-react"

export function SkillsEditor() {
  const [groups, setGroups] = useState<SkillGroup[]>([])
  const [softSkills, setSoftSkills] = useState<SoftSkill[]>([])
  const [editing, setEditing] = useState<"group" | "soft" | null>(null)
  const [formGroup, setFormGroup] = useState<Partial<SkillGroup>>({})
  const [formSoft, setFormSoft] = useState<Partial<SoftSkill>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const [g, s] = await Promise.all([
      supabase.from("skill_groups").select("*").order("sort_order"),
      supabase.from("soft_skills").select("*").order("sort_order"),
    ])
    if (g.data) setGroups(g.data)
    if (s.data) setSoftSkills(s.data)
  }

  useEffect(() => { load() }, [])

  function showSuccess(msg: string) { setSuccess(msg); setTimeout(() => setSuccess(""), 3000) }

  async function handleSaveGroup() {
    setSaving(true)
    try {
      await upsertSkillGroup({
        ...(formGroup.id ? { id: formGroup.id } : {}),
        title: formGroup.title || "",
        description: formGroup.description || "",
        icon_name: formGroup.icon_name || "Star",
        items: formGroup.items || [],
        sort_order: formGroup.sort_order ?? groups.length,
      })
      await load()
      showSuccess(formGroup.id ? "Groupe mis a jour" : "Groupe ajoute")
      setEditing(null); setFormGroup({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteGroup(id: string) {
    if (!confirm("Supprimer ce groupe ?")) return
    setDeletingId(id)
    try { await deleteSkillGroup(id); await load(); showSuccess("Groupe supprime") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  async function handleSaveSoft() {
    setSaving(true)
    try {
      await upsertSoftSkill({
        ...(formSoft.id ? { id: formSoft.id } : {}),
        label: formSoft.label || "",
        icon_name: formSoft.icon_name || "Star",
        sort_order: formSoft.sort_order ?? softSkills.length,
      })
      await load()
      showSuccess(formSoft.id ? "Qualite mise a jour" : "Qualite ajoutee")
      setEditing(null); setFormSoft({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteSoft(id: string) {
    if (!confirm("Supprimer cette qualite ?")) return
    setDeletingId(id)
    try { await deleteSoftSkill(id); await load(); showSuccess("Qualite supprimee") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  function addItem() { setFormGroup({ ...formGroup, items: [...(formGroup.items || []), ""] }) }
  function updateItem(i: number, v: string) { const items = [...(formGroup.items || [])]; items[i] = v; setFormGroup({ ...formGroup, items }) }
  function removeItem(i: number) { setFormGroup({ ...formGroup, items: (formGroup.items || []).filter((_, idx) => idx !== i) }) }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      {/* Skill Groups */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Groupes de competences ({groups.length})</h3>
          {editing !== "group" && <AddButton label="Ajouter un groupe" onClick={() => { setFormGroup({ items: [], sort_order: groups.length }); setEditing("group") }} />}
        </div>

        {editing === "group" ? (
          <FormWrapper title={formGroup.id ? "Modifier le groupe" : "Nouveau groupe"} onSave={handleSaveGroup} onCancel={() => { setEditing(null); setFormGroup({}) }} saving={saving}>
            <FieldInput label="Titre" value={formGroup.title || ""} onChange={(v) => setFormGroup({ ...formGroup, title: v })} />
            <FieldTextarea label="Description" value={formGroup.description || ""} onChange={(v) => setFormGroup({ ...formGroup, description: v })} rows={2} />
            <FieldSelect label="Icone" value={formGroup.icon_name || "Star"} onChange={(v) => setFormGroup({ ...formGroup, icon_name: v })} options={availableIcons} />
            <FieldInput label="Ordre" type="number" value={String(formGroup.sort_order ?? 0)} onChange={(v) => setFormGroup({ ...formGroup, sort_order: parseInt(v) || 0 })} />

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-muted-foreground">Competences</label>
                <button onClick={addItem} className="flex items-center gap-1 text-xs text-primary hover:underline"><Plus className="h-3 w-3" />Ajouter</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(formGroup.items || []).map((item, i) => (
                  <div key={i} className="flex items-center gap-1 rounded-md border border-border bg-secondary/30 px-2 py-1">
                    <input value={item} onChange={(e) => updateItem(i, e.target.value)} className="w-28 bg-transparent text-xs text-foreground focus:outline-none" placeholder="Competence..." />
                    <button onClick={() => removeItem(i)} className="text-muted-foreground hover:text-destructive"><X className="h-3 w-3" /></button>
                  </div>
                ))}
              </div>
            </div>
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {groups.map((g) => (
              <ItemCard key={g.id} title={g.title} subtitle={`${g.items.length} competences`} onEdit={() => { setFormGroup(g); setEditing("group") }} onDelete={() => handleDeleteGroup(g.id)} deleting={deletingId === g.id} />
            ))}
          </div>
        )}
      </div>

      {/* Soft Skills */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Qualites humaines ({softSkills.length})</h3>
          {editing !== "soft" && <AddButton label="Ajouter une qualite" onClick={() => { setFormSoft({ sort_order: softSkills.length }); setEditing("soft") }} />}
        </div>

        {editing === "soft" ? (
          <FormWrapper title={formSoft.id ? "Modifier la qualite" : "Nouvelle qualite"} onSave={handleSaveSoft} onCancel={() => { setEditing(null); setFormSoft({}) }} saving={saving}>
            <FieldInput label="Label" value={formSoft.label || ""} onChange={(v) => setFormSoft({ ...formSoft, label: v })} />
            <FieldSelect label="Icone" value={formSoft.icon_name || "Star"} onChange={(v) => setFormSoft({ ...formSoft, icon_name: v })} options={availableIcons} />
            <FieldInput label="Ordre" type="number" value={String(formSoft.sort_order ?? 0)} onChange={(v) => setFormSoft({ ...formSoft, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {softSkills.map((s) => (
              <ItemCard key={s.id} title={s.label} subtitle={`Icone: ${s.icon_name}`} onEdit={() => { setFormSoft(s); setEditing("soft") }} onDelete={() => handleDeleteSoft(s.id)} deleting={deletingId === s.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
