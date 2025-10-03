import { query } from "@/lib/database"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const sucursales = await query(
      `SELECT id, nombre, direccion, telefono, email, capacidad_maxima, horario_apertura, horario_cierre, estado
       FROM sucursales 
       WHERE estado = 'activa'
       ORDER BY nombre`,
    )

    return NextResponse.json(sucursales)
  } catch (error) {
    console.error("[v0] Error fetching sucursales:", error)
    return NextResponse.json({ error: "Error al cargar sucursales" }, { status: 500 })
  }
}
