# Backend - Agroquimica San Bernardo

## Preparación

1. Instalar dependencias:

```bash
cd backend
npm install
```

2. Ejecutar en modo desarrollo:

```bash
npm run dev
```

## Estructura

- `src/app.ts`: configuración principal de Express
- `src/server.ts`: arranque del servidor
- `src/routes/`: rutas por módulo
- `src/controllers/`: controladores de negocio
- `src/middleware/`: middleware de auditoría y manejo de errores
- `src/services/`: servicios compartidos, incluyendo auditoría
- `src/types/`: tipos TypeScript
- `prisma/schema.prisma`: esquema base para PostgreSQL + Prisma

## Auditoría

Cada petición se registra con:
- usuario (`x-user-id`)
- rol (`x-user-role`)
- fecha/hora
- detalle de la acción

Para simularlo en las llamadas, agrega encabezados HTTP:

- `x-user-id`
- `x-user-role`
