import { isAdminAuthenticated } from "@/lib/admin-auth"
import { redirect } from "next/navigation"
import { AdminDashboard } from "@/components/admin/dashboard"

export default async function AdminPage() {
  const isAuth = await isAdminAuthenticated()
  if (!isAuth) redirect("/admin/login")

  return <AdminDashboard />
}
