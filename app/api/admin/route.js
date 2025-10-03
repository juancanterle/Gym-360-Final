import { NextResponse } from "next/server"
import { query } from "@/lib/database"

export async function GET() {
  try {
    const admins = await query(
      `SELECT us.id, us.email, us.nombre, us.apellido, us.rol, us.sucursal_id, us.activo,
              s.nombre as sucursal_nombre
       FROM usuarios_sistema us
       LEFT JOIN sucursales s ON us.sucursal_id = s.id
       WHERE us.rol IN ('super_admin', 'admin_sucursal')
       ORDER BY us.fecha_creacion DESC`,
      [],
    )

    return NextResponse.json(admins)
  } catch (error) {
    console.error("[v0] Error fetching admins:", error)
    return NextResponse.json({ error: "Error al obtener administradores" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { nombre, apellido, email, password, rol, sucursal_id } = await request.json()

    if (!nombre || !apellido || !email || !password || !rol) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 })
    }

    const existing = await query("SELECT id FROM usuarios_sistema WHERE email = ?", [email])

    if (existing.length > 0) {
      return NextResponse.json({ error: "El email ya está registrado" }, { status: 400 })
    }

    const passwordBase64 = Buffer.from(password).toString("base64")
    const result = await query(
      `INSERT INTO usuarios_sistema (nombre, apellido, email, password_hash, rol, sucursal_id, activo)
       VALUES (?, ?, ?, ?, ?, ?, TRUE)`,
      [nombre, apellido, email, passwordBase64, rol, sucursal_id],
    )

    console.log("[v0] Admin created successfully:", email)

    return NextResponse.json({
      success: true,
      id: result.insertId,
    })
  } catch (error) {
    console.error("[v0] Error creating admin:", error)
    return NextResponse.json({ error: "Error al crear administrador" }, { status: 500 })
  }
}
