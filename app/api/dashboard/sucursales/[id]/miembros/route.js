import { query } from "@/lib/database"
import { NextResponse } from "next/server"

export async function GET(request, { params }) {
  try {
    const { id } = params
    const { searchParams } = new URL(request.url)
    const filtro = searchParams.get("filtro") || "todos"

    let whereClause = "WHERE m.sucursal_id = ?"
    if (filtro === "morosos") {
      whereClause += " AND mem.estado = 'vencida'"
    } else if (filtro === "activos") {
      whereClause += " AND mem.estado = 'activa'"
    }

    const miembros = await query(
      `SELECT 
        m.id,
        CONCAT(m.nombre, ' ', m.apellido) as nombre_completo,
        m.email,
        m.telefono,
        m.fecha_registro,
        mem.estado as estado_membresia,
        mem.fecha_inicio,
        mem.fecha_fin,
        pm.nombre as plan,
        pm.precio,
        DATEDIFF(NOW(), mem.fecha_fin) as dias_vencido
       FROM miembros m
       LEFT JOIN membresias mem ON mem.miembro_id = m.id
       LEFT JOIN planes_membresia pm ON mem.plan_id = pm.id
       ${whereClause}
       ORDER BY m.nombre, m.apellido`,
      [id],
    )

    const miembrosConSemaforo = miembros.map((miembro) => {
      let semaforo = "green"
      if (miembro.estado_membresia === "vencida") {
        semaforo = miembro.dias_vencido > 30 ? "red" : "yellow"
      } else if (miembro.estado_membresia === "suspendida") {
        semaforo = "red"
      }

      return {
        ...miembro,
        semaforo,
      }
    })

    return NextResponse.json(miembrosConSemaforo)
  } catch (error) {
    console.error("[v0] Error fetching miembros:", error)
    return NextResponse.json({ error: "Error al cargar miembros" }, { status: 500 })
  }
}
