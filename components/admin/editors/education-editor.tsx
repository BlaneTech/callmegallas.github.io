"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { upsertEducation, deleteEducation, upsertLanguage, deleteLanguage, upsertInterest, deleteInterest } from "@/lib/actions"
import type { EducationData, LanguageData, InterestData } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, SuccessMessage,
} from "../ui-parts"

export function EducationEditor() {
  const [education, setEducation] = useState<EducationData[]>([])
  const [languages, setLanguages] = useState<LanguageData[]>([])
  const [interests, setInterests] = useState<InterestData[]>([])
  const [editing, setEditing] = useState<"edu" | "lang" | "interest" | null>(null)
  const [formEdu, setFormEdu] = useState<Partial<EducationData>>({})
  const [formLang, setFormLang] = useState<Partial<LanguageData>>({})
  const [formInterest, setFormInterest] = useState<Partial<InterestData>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const [e, l, i] = await Promise.all([
      supabase.from("education").select("*").order("sort_order"),
      supabase.from("languages").select("*").order("sort_order"),
      supabase.from("interests").select("*").order("sort_order"),
    ])
    if (e.data) setEducation(e.data)
    if (l.data) setLanguages(l.data)
    if (i.data) setInterests(i.data)
  }

  useEffect(() => { load() }, [])
  function showSuccess(msg: string) { setSuccess(msg); setTimeout(() => setSuccess(""), 3000) }

  // Education
  async function handleSaveEdu() {
    setSaving(true)
    try {
      await upsertEducation({
        ...(formEdu.id ? { id: formEdu.id } : {}),
        period: formEdu.period || "",
        title: formEdu.title || "",
        subtitle: formEdu.subtitle || null,
        institution: formEdu.institution || "",
        location: formEdu.location || "",
        sort_order: formEdu.sort_order ?? education.length,
      })
      await load()
      showSuccess(formEdu.id ? "Formation mise a jour" : "Formation ajoutee")
      setEditing(null); setFormEdu({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteEdu(id: string) {
    if (!confirm("Supprimer cette formation ?")) return
    setDeletingId(id)
    try { await deleteEducation(id); await load(); showSuccess("Formation supprimee") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  // Languages
  async function handleSaveLang() {
    setSaving(true)
    try {
      await upsertLanguage({
        ...(formLang.id ? { id: formLang.id } : {}),
        language: formLang.language || "",
        level: formLang.level || "",
        percent: formLang.percent ?? 50,
        sort_order: formLang.sort_order ?? languages.length,
      })
      await load()
      showSuccess(formLang.id ? "Langue mise a jour" : "Langue ajoutee")
      setEditing(null); setFormLang({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteLang(id: string) {
    if (!confirm("Supprimer cette langue ?")) return
    setDeletingId(id)
    try { await deleteLanguage(id); await load(); showSuccess("Langue supprimee") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  // Interests
  async function handleSaveInterest() {
    setSaving(true)
    try {
      await upsertInterest({
        ...(formInterest.id ? { id: formInterest.id } : {}),
        label: formInterest.label || "",
        sort_order: formInterest.sort_order ?? interests.length,
      })
      await load()
      showSuccess(formInterest.id ? "Interet mis a jour" : "Interet ajoute")
      setEditing(null); setFormInterest({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteInterest(id: string) {
    if (!confirm("Supprimer cet interet ?")) return
    setDeletingId(id)
    try { await deleteInterest(id); await load(); showSuccess("Interet supprime") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      {/* Education */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Formations ({education.length})</h3>
          {editing !== "edu" && <AddButton label="Ajouter" onClick={() => { setFormEdu({ sort_order: education.length }); setEditing("edu") }} />}
        </div>
        {editing === "edu" ? (
          <FormWrapper title={formEdu.id ? "Modifier" : "Nouvelle formation"} onSave={handleSaveEdu} onCancel={() => { setEditing(null); setFormEdu({}) }} saving={saving}>
            <div className="grid grid-cols-2 gap-4">
              <FieldInput label="Periode" value={formEdu.period || ""} onChange={(v) => setFormEdu({ ...formEdu, period: v })} placeholder="2021 - 2022" />
              <FieldInput label="Ordre" type="number" value={String(formEdu.sort_order ?? 0)} onChange={(v) => setFormEdu({ ...formEdu, sort_order: parseInt(v) || 0 })} />
            </div>
            <FieldInput label="Titre" value={formEdu.title || ""} onChange={(v) => setFormEdu({ ...formEdu, title: v })} />
            <FieldInput label="Sous-titre (optionnel)" value={formEdu.subtitle || ""} onChange={(v) => setFormEdu({ ...formEdu, subtitle: v })} />
            <div className="grid grid-cols-2 gap-4">
              <FieldInput label="Institution" value={formEdu.institution || ""} onChange={(v) => setFormEdu({ ...formEdu, institution: v })} />
              <FieldInput label="Lieu" value={formEdu.location || ""} onChange={(v) => setFormEdu({ ...formEdu, location: v })} />
            </div>
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {education.map((e) => (
              <ItemCard key={e.id} title={e.title} subtitle={`${e.institution} - ${e.period}`} onEdit={() => { setFormEdu(e); setEditing("edu") }} onDelete={() => handleDeleteEdu(e.id)} deleting={deletingId === e.id} />
            ))}
          </div>
        )}
      </div>

      {/* Languages */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Langues ({languages.length})</h3>
          {editing !== "lang" && <AddButton label="Ajouter" onClick={() => { setFormLang({ percent: 50, sort_order: languages.length }); setEditing("lang") }} />}
        </div>
        {editing === "lang" ? (
          <FormWrapper title={formLang.id ? "Modifier" : "Nouvelle langue"} onSave={handleSaveLang} onCancel={() => { setEditing(null); setFormLang({}) }} saving={saving}>
            <FieldInput label="Langue" value={formLang.language || ""} onChange={(v) => setFormLang({ ...formLang, language: v })} />
            <FieldInput label="Niveau" value={formLang.level || ""} onChange={(v) => setFormLang({ ...formLang, level: v })} placeholder="Natif, Professionnel..." />
            <FieldInput label="Pourcentage" type="number" value={String(formLang.percent ?? 50)} onChange={(v) => setFormLang({ ...formLang, percent: parseInt(v) || 0 })} />
            <FieldInput label="Ordre" type="number" value={String(formLang.sort_order ?? 0)} onChange={(v) => setFormLang({ ...formLang, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {languages.map((l) => (
              <ItemCard key={l.id} title={l.language} subtitle={`${l.level} (${l.percent}%)`} onEdit={() => { setFormLang(l); setEditing("lang") }} onDelete={() => handleDeleteLang(l.id)} deleting={deletingId === l.id} />
            ))}
          </div>
        )}
      </div>

      {/* Interests */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">{"Centres d'interet"} ({interests.length})</h3>
          {editing !== "interest" && <AddButton label="Ajouter" onClick={() => { setFormInterest({ sort_order: interests.length }); setEditing("interest") }} />}
        </div>
        {editing === "interest" ? (
          <FormWrapper title={formInterest.id ? "Modifier" : "Nouvel interet"} onSave={handleSaveInterest} onCancel={() => { setEditing(null); setFormInterest({}) }} saving={saving}>
            <FieldInput label="Label" value={formInterest.label || ""} onChange={(v) => setFormInterest({ ...formInterest, label: v })} />
            <FieldInput label="Ordre" type="number" value={String(formInterest.sort_order ?? 0)} onChange={(v) => setFormInterest({ ...formInterest, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {interests.map((i) => (
              <ItemCard key={i.id} title={i.label} onEdit={() => { setFormInterest(i); setEditing("interest") }} onDelete={() => handleDeleteInterest(i.id)} deleting={deletingId === i.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
