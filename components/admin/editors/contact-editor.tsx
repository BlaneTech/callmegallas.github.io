"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { updateContact, upsertContactLink, deleteContactLink } from "@/lib/actions"
import { availableIcons } from "@/lib/icons"
import type { ContactData, ContactLink } from "@/lib/types"
import {
  ItemCard, FormWrapper, AddButton, FieldInput, FieldTextarea, FieldSelect, SuccessMessage,
} from "../ui-parts"

export function ContactEditor() {
  const [contact, setContact] = useState<ContactData | null>(null)
  const [links, setLinks] = useState<ContactLink[]>([])
  const [editing, setEditing] = useState<"contact" | "link" | null>(null)
  const [formLink, setFormLink] = useState<Partial<ContactLink>>({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function load() {
    const supabase = createClient()
    const [c, l] = await Promise.all([
      supabase.from("contact").select("*").single(),
      supabase.from("contact_links").select("*").order("sort_order"),
    ])
    if (c.data) setContact(c.data)
    if (l.data) setLinks(l.data)
  }

  useEffect(() => { load() }, [])
  function showSuccess(msg: string) { setSuccess(msg); setTimeout(() => setSuccess(""), 3000) }

  async function handleSaveContact() {
    if (!contact) return
    setSaving(true)
    try {
      await updateContact(contact)
      showSuccess("Contact mis a jour")
      setEditing(null)
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleSaveLink() {
    setSaving(true)
    try {
      await upsertContactLink({
        ...(formLink.id ? { id: formLink.id } : {}),
        label: formLink.label || "",
        href: formLink.href || "",
        icon_name: formLink.icon_name || "Link",
        subtitle: formLink.subtitle || "",
        external: formLink.external ?? false,
        sort_order: formLink.sort_order ?? links.length,
      })
      await load()
      showSuccess(formLink.id ? "Lien mis a jour" : "Lien ajoute")
      setEditing(null); setFormLink({})
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  async function handleDeleteLink(id: string) {
    if (!confirm("Supprimer ce lien ?")) return
    setDeletingId(id)
    try { await deleteContactLink(id); await load(); showSuccess("Lien supprime") }
    catch (e: any) { alert(e.message) }
    setDeletingId(null)
  }

  if (!contact) return <div className="text-sm text-muted-foreground">Chargement...</div>

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {success && <SuccessMessage message={success} />}

      {editing === "contact" ? (
        <FormWrapper title="Modifier le contact" onSave={handleSaveContact} onCancel={() => setEditing(null)} saving={saving}>
          <FieldInput label="Heading" value={contact.heading} onChange={(v) => setContact({ ...contact, heading: v })} />
          <FieldTextarea label="Description" value={contact.description} onChange={(v) => setContact({ ...contact, description: v })} />
          <FieldInput label="Texte localisation" value={contact.location_text} onChange={(v) => setContact({ ...contact, location_text: v })} />
          <FieldInput label="Sous-titre localisation" value={contact.location_subtitle} onChange={(v) => setContact({ ...contact, location_subtitle: v })} />
        </FormWrapper>
      ) : (
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-foreground">Informations Contact</h3>
            <button onClick={() => setEditing("contact")} className="text-xs text-primary hover:underline">Modifier</button>
          </div>
          <dl className="flex flex-col gap-2 text-sm">
            <div><dt className="text-muted-foreground">Heading</dt><dd className="text-foreground">{contact.heading}</dd></div>
            <div><dt className="text-muted-foreground">Localisation</dt><dd className="text-foreground">{contact.location_text}</dd></div>
          </dl>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-foreground">Liens de contact ({links.length})</h3>
          {editing !== "link" && <AddButton label="Ajouter un lien" onClick={() => { setFormLink({ external: false, sort_order: links.length }); setEditing("link") }} />}
        </div>

        {editing === "link" ? (
          <FormWrapper title={formLink.id ? "Modifier le lien" : "Nouveau lien"} onSave={handleSaveLink} onCancel={() => { setEditing(null); setFormLink({}) }} saving={saving}>
            <FieldInput label="Label" value={formLink.label || ""} onChange={(v) => setFormLink({ ...formLink, label: v })} placeholder="falloud70@gmail.com" />
            <FieldInput label="URL" value={formLink.href || ""} onChange={(v) => setFormLink({ ...formLink, href: v })} placeholder="mailto:falloud70@gmail.com" />
            <FieldInput label="Sous-titre" value={formLink.subtitle || ""} onChange={(v) => setFormLink({ ...formLink, subtitle: v })} placeholder="Envoyez-moi un email" />
            <FieldSelect label="Icone" value={formLink.icon_name || "Link"} onChange={(v) => setFormLink({ ...formLink, icon_name: v })} options={availableIcons} />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formLink.external ?? false}
                onChange={(e) => setFormLink({ ...formLink, external: e.target.checked })}
                className="rounded border-border"
              />
              <label className="text-xs text-muted-foreground">Lien externe (ouvrir dans un nouvel onglet)</label>
            </div>
            <FieldInput label="Ordre" type="number" value={String(formLink.sort_order ?? 0)} onChange={(v) => setFormLink({ ...formLink, sort_order: parseInt(v) || 0 })} />
          </FormWrapper>
        ) : (
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <ItemCard key={link.id} title={link.label} subtitle={link.href} onEdit={() => { setFormLink(link); setEditing("link") }} onDelete={() => handleDeleteLink(link.id)} deleting={deletingId === link.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
