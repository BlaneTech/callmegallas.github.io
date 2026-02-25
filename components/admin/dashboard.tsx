"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { logoutAction } from "@/lib/admin-auth"
import {
  LayoutDashboard, User, Briefcase, Wrench, GraduationCap, Phone,
  LogOut, ChevronRight, Home, ArrowLeft
} from "lucide-react"
import { cn } from "@/lib/utils"
import { HeroEditor } from "./editors/hero-editor"
import { AboutEditor } from "./editors/about-editor"
import { ExperienceEditor } from "./editors/experience-editor"
import { SkillsEditor } from "./editors/skills-editor"
import { EducationEditor } from "./editors/education-editor"
import { ContactEditor } from "./editors/contact-editor"

const SECTIONS = [
  { key: "hero", label: "Hero", icon: Home },
  { key: "about", label: "A propos", icon: User },
  { key: "experience", label: "Experiences", icon: Briefcase },
  { key: "skills", label: "Competences", icon: Wrench },
  { key: "education", label: "Formation", icon: GraduationCap },
  { key: "contact", label: "Contact", icon: Phone },
] as const

type SectionKey = (typeof SECTIONS)[number]["key"]

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<SectionKey>("hero")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const router = useRouter()

  async function handleLogout() {
    await logoutAction()
    router.push("/admin/login")
  }

  const activeLabel = SECTIONS.find((s) => s.key === activeSection)?.label

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex flex-col border-r border-border bg-card transition-all duration-300",
          sidebarOpen ? "w-64" : "w-16"
        )}
      >
        <div className="flex h-16 items-center gap-3 border-b border-border px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            FD
          </div>
          {sidebarOpen && (
            <span className="text-sm font-semibold text-foreground">Admin Panel</span>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          <div className="flex flex-col gap-1">
            {SECTIONS.map((section) => (
              <button
                key={section.key}
                onClick={() => setActiveSection(section.key)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  activeSection === section.key
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <section.icon className="h-4 w-4 shrink-0" />
                {sidebarOpen && <span>{section.label}</span>}
                {sidebarOpen && activeSection === section.key && (
                  <ChevronRight className="ml-auto h-3 w-3" />
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="border-t border-border p-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span>Voir le site</span>}
          </a>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span>Deconnexion</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className={cn("flex-1 transition-all duration-300", sidebarOpen ? "ml-64" : "ml-16")}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur-lg px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <LayoutDashboard className="h-4 w-4" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">{activeLabel}</h1>
          </div>
        </header>

        <div className="p-6">
          {activeSection === "hero" && <HeroEditor />}
          {activeSection === "about" && <AboutEditor />}
          {activeSection === "experience" && <ExperienceEditor />}
          {activeSection === "skills" && <SkillsEditor />}
          {activeSection === "education" && <EducationEditor />}
          {activeSection === "contact" && <ContactEditor />}
        </div>
      </main>
    </div>
  )
}
