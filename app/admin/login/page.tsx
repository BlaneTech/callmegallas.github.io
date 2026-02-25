import { isAdminAuthenticated } from "@/lib/admin-auth"
import { redirect } from "next/navigation"
import { AdminLoginForm } from "@/components/admin/login-form"

export default async function AdminLoginPage() {
  const isAuth = await isAdminAuthenticated()
  if (isAuth) redirect("/admin")

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground text-lg font-bold">
            FD
          </div>
          <h1 className="text-2xl font-bold text-foreground">Administration</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Entrez votre mot de passe pour acceder au panneau admin.
          </p>
        </div>
        <AdminLoginForm />
      </div>
    </div>
  )
}
