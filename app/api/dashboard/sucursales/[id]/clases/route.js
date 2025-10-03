import { query } from "@/lib/database"
import { NextResponse } from "next/server"

export async function GET(request, { params }) {
  try {
    const { id } = params

    const clases = await query(
      `SELECT 
        c.id,
        c.nombre,
        tc.nombre as tipo,
        c.capacidad_maxima,
        c.horario,
        c.duracion_minutos,
        COUNT(ic.id) as inscritos,
        CONCAT(e.nombre, ' ', e.apellido) as entrenador
       FROM clases c
       LEFT JOIN tipos_clases tc ON c.tipo_clase_id = tc.id
       LEFT JOIN entrenadores e ON c.entrenador_id = e.id
       LEFT JOIN inscripciones_clases ic ON ic.clase_id = c.id
       WHERE c.sucursal_id = ?
       GROUP BY c.id, c.nombre, tc.nombre, c.capacidad_maxima, c.horario, c.duracion_minutos, e.nombre, e.apellido
       ORDER BY c.horario`,
      [id],
    )

    const clasesConSemaforo = clases.map((clase) => {
      const ocupacion = (clase.inscritos / clase.capacidad_maxima) * 100

      let semaforo = "green"
      if (ocupacion >= 90) {
        semaforo = "red"
      } else if (ocupacion >= 75) {
        semaforo = "yellow"
      }

      return {
        ...clase,
        ocupacion: Math.round(ocupacion),
        semaforo,
      }
    })

    return NextResponse.json(clasesConSemaforo)
  } catch (error) {
    console.error("[v0] Error fetching clases:", error)
    return NextResponse.json({ error: "Error al cargar clases" }, { status: 500 })
  }
}
