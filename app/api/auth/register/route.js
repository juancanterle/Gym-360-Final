import { NextResponse } from "next/server"
import { query } from "@/lib/database"

export async function POST(request) {
  try {
    const { nombre, apellido, email, telefono, password, sucursal_id } = await request.json()

    if (!nombre || !apellido || !email || !password || !sucursal_id) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 })
    }

    console.log("[v0] Registering new member:", email)

    const existingUser = await query("SELECT id FROM usuarios_miembros WHERE email = ?", [email])

    if (existingUser.length > 0) {
      return NextResponse.json({ error: "El email ya está registrado" }, { status: 400 })
    }

    const sucursal = await query("SELECT id, nombre FROM sucursales WHERE id = ? AND activa = TRUE", [sucursal_id])

    if (sucursal.length === 0) {
      return NextResponse.json({ error: "Sucursal no válida" }, { status: 400 })
    }

    const resultMiembro = await query(
      `INSERT INTO miembros (nombre, apellido, email, telefono, fecha_registro, sucursal_id, activo)
       VALUES (?, ?, ?, ?, CURDATE(), ?, TRUE)`,
      [nombre, apellido, email, telefono, sucursal_id],
    )

    const miembroId = resultMiembro.insertId

    const passwordBase64 = Buffer.from(password).toString("base64")
    await query("INSERT INTO usuarios_miembros (miembro_id, email, password_hash, activo) VALUES (?, ?, ?, TRUE)", [
      miembroId,
      email,
      passwordBase64,
    ])

    console.log("[v0] Member registered successfully:", email)

    return NextResponse.json({
      success: true,
      message: "Usuario registrado exitosamente",
      miembro_id: miembroId,
    })
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Error al registrar usuario" }, { status: 500 })
  }
}
