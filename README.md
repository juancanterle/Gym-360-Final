# GYM360 Dashboard

Dashboard web para gestión integral de cadena de gimnasios que centraliza ventas de membresías, asistencia, ocupación de clases, morosidad y desempeño por sucursal/plan/entrenador.

## 🏋️ Características Principales

- **Dashboard Integral**: Visualización centralizada de métricas clave
- **Drill-down de 3+ niveles**: Navegación detallada desde sucursal → entrenador → cliente
- **Semaforización**: Indicadores visuales de estado (verde/amarillo/rojo)
- **Autenticación segura**: Sistema de login con encriptación Base64
- **Responsive Design**: Optimizado para desktop, tablet y móvil

## 🎯 Funcionalidades

### 1. Gestión de Membresías
- Seguimiento de membresías activas, vencidas y canceladas
- Análisis de tendencias de nuevas inscripciones
- Control de planes y precios

### 2. Control de Asistencia
- Registro de entrada/salida de miembros
- Estadísticas de ocupación por sucursal
- Patrones de uso por horarios

### 3. Ocupación de Clases
- Monitoreo de capacidad vs inscritos
- Rendimiento por tipo de clase
- Gestión de entrenadores

### 4. Control de Morosidad
- Seguimiento de pagos pendientes y vencidos
- Alertas de riesgo de baja
- Análisis de ingresos por sucursal

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Charts**: Recharts
- **Base de Datos**: MySQL
- **Autenticación**: Sistema personalizado con encriptación Base64

## 📊 Estructura de la Base de Datos

### Entidades Principales:
1. **Sucursales**: Gestión de ubicaciones
2. **Miembros**: Información de clientes
3. **Membresías**: Relación miembro-plan-sucursal
4. **Clases**: Programación y ocupación
5. **Entrenadores**: Personal y rendimiento
6. **Pagos**: Control financiero
7. **Asistencias**: Registro de uso

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- MySQL 8.0+
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
\`\`\`bash
git clone https://github.com/tu-usuario/gym360-dashboard.git
cd gym360-dashboard
\`\`\`

2. **Instalar dependencias**
\`\`\`bash
npm install
\`\`\`

3. **Configurar la base de datos**
\`\`\`bash
# Ejecutar scripts SQL en orden:
# 1. scripts/01-create-database.sql
# 2. scripts/02-insert-sample-data.sql
\`\`\`

4. **Configurar variables de entorno**
\`\`\`bash
# Crear archivo .env.local
DATABASE_URL="mysql://usuario:password@localhost:3306/gym360_db"
NEXTAUTH_SECRET="tu-secret-key"
\`\`\`

5. **Ejecutar en desarrollo**
\`\`\`bash
npm run dev
\`\`\`

## 🔐 Credenciales de Acceso

**Usuario Administrador:**
- Email: `admin@gym360.com`
- Contraseña: `admin123`

**Usuario Manager:**
- Email: `manager@gym360.com`
- Contraseña: `manager123`

## 📱 Estructura del Proyecto

\`\`\`
gym360-dashboard/
├── app/                    # App Router de Next.js
│   ├── dashboard/         # Páginas del dashboard
│   ├── login/            # Página de login
│   ├── globals.css       # Estilos globales
│   └── layout.tsx        # Layout principal
├── components/            # Componentes React
│   ├── auth/             # Componentes de autenticación
│   ├── dashboard/        # Componentes del dashboard
│   └── ui/               # Componentes UI (shadcn)
├── lib/                  # Utilidades
├── scripts/              # Scripts SQL
└── README.md
\`\`\`

## 🎨 Sistema de Diseño

### Colores Principales:
- **Primary**: Verde #15803d (crecimiento y salud)
- **Secondary**: Verde brillante #84cc16 (acciones destacadas)
- **Success**: Verde #15803d (buen rendimiento)
- **Warning**: Amarillo #f59e0b (atención requerida)
- **Danger**: Rojo #dc2626 (crítico)

### Tipografía:
- **Headings**: Geist Sans Bold
- **Body**: Geist Sans Regular

## 📈 Indicadores Clave (KPIs)

1. **Miembros Activos**: Total de membresías vigentes
2. **Ingresos Mensuales**: Suma de pagos del período
3. **Ocupación Promedio**: % de uso de capacidad instalada
4. **Tasa de Retención**: % de renovaciones vs cancelaciones

## 🔄 Drill-down Navigation

### Nivel 1: Vista General
- Métricas consolidadas de todas las sucursales
- Gráficos de tendencias generales

### Nivel 2: Por Sucursal
- Rendimiento específico por ubicación
- Comparativa entre sucursales

### Nivel 3: Por Entrenador/Clase
- Detalle individual de performance
- Métricas específicas de cada entrenador

## 🚦 Sistema de Semaforización

- 🟢 **Verde**: Rendimiento óptimo (>80% ocupación, pagos al día)
- 🟡 **Amarillo**: Atención requerida (60-80% ocupación, algunos atrasos)
- 🔴 **Rojo**: Situación crítica (<60% ocupación, morosidad alta)

## 📋 Entregables del Proyecto

### Primera Entrega (8/10):
- ✅ Canónico de la BD
- ✅ Sistema de login funcional
- ✅ Diseño completo de UI (no funcional)

### Segunda Entrega (29/10):
- 🔄 Indicadores funcionando en todos los niveles

### Tercera Entrega (12/11):
- 🔄 Proyecto completo y funcional

## 👥 Equipo de Desarrollo

- **Mauricio Garcia**
- **Cristian Medin**
- **Alejo Nardon**

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto, contacta al equipo de desarrollo.

---

**GYM360 Dashboard** - Transformando la gestión de gimnasios con tecnología moderna 🏋️‍♂️
