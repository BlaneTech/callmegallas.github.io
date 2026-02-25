import {
  BarChart3, Database, Workflow, Sparkles, TrendingUp, Zap, Users,
  Target, Lightbulb, ClipboardCheck, Mail, Phone, Linkedin, MapPin,
  Globe, BookOpen, GraduationCap, Briefcase, ArrowUpRight, Star, Link,
  type LucideIcon
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  BarChart3,
  Database,
  Workflow,
  Sparkles,
  TrendingUp,
  Zap,
  Users,
  Target,
  Lightbulb,
  ClipboardCheck,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Globe,
  BookOpen,
  GraduationCap,
  Briefcase,
  ArrowUpRight,
  Star,
  Link,
}

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || Star
}

export const availableIcons = Object.keys(iconMap)
