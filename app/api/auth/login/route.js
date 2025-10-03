import { NextResponse } from "next/server"
import { validateSystemUser, validateMemberUser } from "@/lib/auth"

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email y contraseña son requeridos" }, { status: 400 })
    }

    console.log("[v0] Attempting login for:", email)

    let user = await validateSystemUser(email, password)

    if (!user) {
      user = await validateMemberUser(email, password)
    }

    if (!user) {
      console.log("[v0] Login failed: Invalid credentials")
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 })
    }

    console.log("[v0] Login successful for:", user.email, "Role:", user.rol)

    return NextResponse.json({
      success: true,
      user: user,
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Error en el servidor" }, { status: 500 })
  }
}
