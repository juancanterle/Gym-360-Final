import { redirect } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { cookies } from "next/headers"

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get("gym360_user")

  if (!userCookie) {
    redirect("/login")
  }

  let user
  try {
    user = JSON.parse(userCookie.value)
  } catch {
    redirect("/login")
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/perfiles/${user.id}`,
    {
      cache: "no-store",
    },
  )

  if (!response.ok) {
    redirect("/login")
  }

  const { perfil } = await response.json()

  return (
    <DashboardLayout>
      <DashboardOverview userProfile={perfil} />
    </DashboardLayout>
  )
}
