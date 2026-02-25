"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { upsertExperience, deleteExperience } from "@/lib/actions"
import type { ExperienceData } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, FieldTextarea, SuccessMessage,
} from "../ui-parts"
import { Plus, X } from "lucide-react"

export function ExperienceEditor() {
  const [items, setItems] = useState<ExperienceData[]>([])
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<Partial<ExperienceData>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const { data } = await supabase.from("experiences").select("*").order("sort_order")
    if (data) setItems(data)
  }

  useEffect(() => { load() }, [])

  function showSuccess(msg: string) {
    setSuccess(msg)
    setTimeout(() => setSuccess(""), 3000)
  }

  function startNew() {
    setForm({ tasks: [], tags: [], sort_order: items.length })
    setEditing(true)
  }

  function startEdit(item: ExperienceData) {
    setForm({ ...item })
    setEditing(true)
  }

  async function handleSave() {
    setSaving(true)
    try {
      await upsertExperience({
        ...(form.id ? { id: form.id } : {}),
        period: form.period || "",
        role: form.role || "",
        company: form.company || "",
        location: form.location || "",
        description: form.description || "",
        tasks: form.tasks || [],
        tags: form.tags || [],
        sort_order: form.sort_order ?? items.length,
      })
      await load()
      showSuccess(form.id ? "Experience mise a jour" : "Experience ajoutee")
      setEditing(false)
      setForm({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDelete(id: string) {
    if (!confirm("Supprimer cette experience ?")) return
    setDeletingId(id)
    try { await deleteExperience(id); await load(); showSuccess("Experience supprimee") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  function addTask() {
    setForm({ ...form, tasks: [...(form.tasks || []), ""] })
  }

  function updateTask(index: number, value: string) {
    const tasks = [...(form.tasks || [])]
    tasks[index] = value
    setForm({ ...form, tasks })
  }

  function removeTask(index: number) {
    setForm({ ...form, tasks: (form.tasks || []).filter((_, i) => i !== index) })
  }

  function addTag() {
    setForm({ ...form, tags: [...(form.tags || []), ""] })
  }

  function updateTag(index: number, value: string) {
    const tags = [...(form.tags || [])]
    tags[index] = value
    setForm({ ...form, tags })
  }

  function removeTag(index: number) {
    setForm({ ...form, tags: (form.tags || []).filter((_, i) => i !== index) })
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-foreground">Experiences ({items.length})</h3>
        {!editing && <AddButton label="Ajouter une experience" onClick={startNew} />}
      </div>

      {editing ? (
        <FormWrapper
          title={form.id ? "Modifier l'experience" : "Nouvelle experience"}
          onSave={handleSave}
          onCancel={() => { setEditing(false); setForm({}) }}
          saving={saving}
        >
          <div className="grid grid-cols-2 gap-4">
            <FieldInput label="Periode" value={form.period || ""} onChange={(v) => setForm({ ...form, period: v })} placeholder="03/2025 - Present" />
            <FieldInput label="Ordre" type="number" value={String(form.sort_order ?? 0)} onChange={(v) => setForm({ ...form, sort_order: parseInt(v) || 0 })} />
          </div>
          <FieldInput label="Role" value={form.role || ""} onChange={(v) => setForm({ ...form, role: v })} />
          <div className="grid grid-cols-2 gap-4">
            <FieldInput label="Entreprise" value={form.company || ""} onChange={(v) => setForm({ ...form, company: v })} />
            <FieldInput label="Lieu" value={form.location || ""} onChange={(v) => setForm({ ...form, location: v })} />
          </div>
          <FieldTextarea label="Description" value={form.description || ""} onChange={(v) => setForm({ ...form, description: v })} />

          {/* Tasks */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Taches</label>
              <button onClick={addTask} className="flex items-center gap-1 text-xs text-primary hover:underline"><Plus className="h-3 w-3" />Ajouter</button>
            </div>
            {(form.tasks || []).map((task, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  value={task}
                  onChange={(e) => updateTask(i, e.target.value)}
                  className="flex-1 rounded-lg border border-border bg-secondary/30 px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Description de la tache..."
                />
                <button onClick={() => removeTask(i)} className="text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-muted-foreground">Tags</label>
              <button onClick={addTag} className="flex items-center gap-1 text-xs text-primary hover:underline"><Plus className="h-3 w-3" />Ajouter</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(form.tags || []).map((tag, i) => (
                <div key={i} className="flex items-center gap-1 rounded-md border border-border bg-secondary/30 px-2 py-1">
                  <input
                    value={tag}
                    onChange={(e) => updateTag(i, e.target.value)}
                    className="w-24 bg-transparent text-xs text-foreground focus:outline-none"
                    placeholder="Tag..."
                  />
                  <button onClick={() => removeTag(i)} className="text-muted-foreground hover:text-destructive"><X className="h-3 w-3" /></button>
                </div>
              ))}
            </div>
          </div>
        </FormWrapper>
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((item) => (
            <ItemCard
              key={item.id}
              title={`${item.role} - ${item.company}`}
              subtitle={item.period}
              onEdit={() => startEdit(item)}
              onDelete={() => handleDelete(item.id)}
              deleting={deletingId === item.id}
            />
          ))}
        </div>
      )}
    </div>
  )
}
