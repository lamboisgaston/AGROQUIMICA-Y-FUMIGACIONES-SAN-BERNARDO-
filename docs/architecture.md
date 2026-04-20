# Arquitectura inicial

## Estructura de carpetas

- `backend/`
  - `src/`
    - `config/`
    - `controllers/`
    - `middleware/`
    - `routes/`
    - `services/`
    - `types/`
  - `prisma/`
  - `package.json`
  - `tsconfig.json`

- `frontend/`
  - carpeta para la futura interfaz de usuario

- `docs/`
  - documentación de la arquitectura y del proyecto

## Rol y auditoría

Roles del sistema:
- Gerente
- Vendedor
- Caja
- Auditor

Regla central de auditoría:
- Cada acción registra `usuario`, `rol usado`, `fecha/hora` y `detalle`.

## Módulos iniciales

- usuarios
- roles
- productos
- stock
- ventas
- pagos
- caja
- compras
- auditoría

## Backend

- Node.js + Express
- Pensado para PostgreSQL + Prisma
- Auditoría implementada con middleware y servicio de registro
