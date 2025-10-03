import { NextResponse } from "next/server"
import { query } from "@/lib/database"

export async function PUT(request, { params }) {
  try {
    const { id } = params
    const { nombre, apellido, email, rol, sucursal_id, activo } = await request.json()

    await query(
      `UPDATE usuarios_sistema 
       SET nombre = ?, apellido = ?, email = ?, rol = ?, sucursal_id = ?, activo = ?
       WHERE id = ?`,
      [nombre, apellido, email, rol, sucursal_id, activo, id],
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error updating admin:", error)
    return NextResponse.json({ error: "Error al actualizar administrador" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params

    await query("UPDATE usuarios_sistema SET activo = FALSE WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error deleting admin:", error)
    return NextResponse.json({ error: "Error al eliminar administrador" }, { status: 500 })
  }
}
