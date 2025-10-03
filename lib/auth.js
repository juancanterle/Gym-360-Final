import { query } from "./database.js"

export async function validateSystemUser(email, password) {
  try {
    const passwordBase64 = Buffer.from(password).toString("base64")

    const users = await query(
      `SELECT us.*, s.nombre as sucursal_nombre 
       FROM usuarios_sistema us 
       LEFT JOIN sucursales s ON us.sucursal_id = s.id 
       WHERE us.email = ? AND us.password_hash = ? AND us.activo = TRUE`,
      [email, passwordBase64],
    )

    if (users.length === 0) {
      return null
    }

    const user = users[0]
    return {
      id: user.id,
      email: user.email,
      nombre: user.nombre,
      apellido: user.apellido,
      rol: user.rol,
      sucursal_id: user.sucursal_id,
      sucursal_nombre: user.sucursal_nombre,
    }
  } catch (error) {
    console.error("[v0] Error validating system user:", error)
    throw error
  }
}

export async function validateMemberUser(email, password) {
  try {
    const passwordBase64 = Buffer.from(password).toString("base64")

    const users = await query(
      `SELECT um.*, m.nombre, m.apellido, m.numero_miembro, m.sucursal_id, s.nombre as sucursal_nombre
       FROM usuarios_miembros um
       JOIN miembros m ON um.miembro_id = m.id
       LEFT JOIN sucursales s ON m.sucursal_id = s.id
       WHERE um.email = ? AND um.password_hash = ? AND um.activo = TRUE AND m.activo = TRUE`,
      [email, passwordBase64],
    )

    if (users.length === 0) {
      return null
    }

    const user = users[0]
    return {
      id: user.id,
      miembro_id: user.miembro_id,
      email: user.email,
      nombre: user.nombre,
      apellido: user.apellido,
      numero_miembro: user.numero_miembro,
      rol: "cliente",
      sucursal_id: user.sucursal_id,
      sucursal_nombre: user.sucursal_nombre,
    }
  } catch (error) {
    console.error("[v0] Error validating member user:", error)
    throw error
  }
}
