import { query } from "@/lib/database"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const sucursales = await query(
      `SELECT 
        s.id,
        s.nombre,
        s.capacidad_maxima,
        COUNT(DISTINCT m.id) as total_miembros,
        COUNT(DISTINCT CASE WHEN mem.estado = 'activa' THEN mem.id END) as miembros_activos,
        COUNT(DISTINCT c.id) as total_clases,
        COALESCE(AVG(
          (SELECT COUNT(*) FROM inscripciones_clases ic WHERE ic.clase_id = c.id) * 100.0 / c.capacidad_maxima
        ), 0) as ocupacion_promedio
       FROM sucursales s
       LEFT JOIN usuarios_sistema us ON us.sucursal_id = s.id
       LEFT JOIN miembros m ON m.sucursal_id = s.id
       LEFT JOIN membresias mem ON mem.miembro_id = m.id
       LEFT JOIN clases c ON c.sucursal_id = s.id
       WHERE s.estado = 'activa'
       GROUP BY s.id, s.nombre, s.capacidad_maxima
       ORDER BY s.nombre`,
    )

    const sucursalesConSemaforo = sucursales.map((sucursal) => {
      const ocupacion = sucursal.ocupacion_promedio || 0
      const capacidadUsada = (sucursal.miembros_activos / sucursal.capacidad_maxima) * 100

      let semaforo = "green"
      if (capacidadUsada > 90 || ocupacion < 50) {
        semaforo = "red"
      } else if (capacidadUsada > 75 || ocupacion < 70) {
        semaforo = "yellow"
      }

      return {
        ...sucursal,
        semaforo,
        ocupacion_promedio: Math.round(ocupacion),
        capacidad_usada: Math.round(capacidadUsada),
      }
    })

    return NextResponse.json(sucursalesConSemaforo)
  } catch (error) {
    console.error("[v0] Error fetching dashboard sucursales:", error)
    return NextResponse.json({ error: "Error al cargar datos del dashboard" }, { status: 500 })
  }
}
