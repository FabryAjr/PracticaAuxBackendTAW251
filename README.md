# Sistema de Gestión de Cine — TAW-251

API REST construida con NestJS, TypeORM y PostgreSQL. Incluye CRUD, relaciones, borrado lógico, validaciones de venta de boletos, JWT y documentación OpenAPI con Scalar.

## Requisitos
- Node.js 20 o superior
- npm
- PostgreSQL 14 o superior

## Instalación

```bash
npm install
```

Crea una base de datos en PostgreSQL:

```sql
CREATE DATABASE cine_db;
```

Copia `.env.example` como `.env` y configura tus credenciales:

```bash
# Windows CMD
copy .env.example .env

# PowerShell / Linux / macOS
cp .env.example .env
```

Edita `DB_USERNAME`, `DB_PASSWORD`, `DB_NAME` y `JWT_SECRET`. No subas `.env` a GitHub.

## Ejecutar

```bash
npm run start:dev
```

- API: http://localhost:3000
- Documentación Scalar: http://localhost:3000/docs
- OpenAPI JSON: http://localhost:3000/openapi-json

En desarrollo `synchronize: true` crea/actualiza las tablas automáticamente. Para producción debe desactivarse y utilizar migraciones.

## Autenticación

1. `POST /auth/register` crea un usuario; la contraseña se almacena con bcrypt.
2. `POST /auth/login` devuelve `access_token`.
3. En Scalar pulsa **Authorize** e introduce el token Bearer (sin escribir `Bearer ` si Scalar agrega el esquema automáticamente).
4. POST, PATCH y DELETE requieren JWT. Los GET son públicos.

Ejemplo de registro:

```json
{
  "username": "admin",
  "email": "admin@cine.com",
  "password": "abc123"
}
```

Ejemplo de inicio de sesión:

```json
{
  "email": "admin@cine.com",
  "password": "abc123"
}
```

## Módulos y rutas

- `/generos`
- `/salas`
- `/peliculas` y sus rutas `/generos`
- `/funciones`
- `/clientes`
- `/boletos`
- `/auth/register`, `/auth/login`

## Reglas de boletos

- No se repite el asiento en una misma función.
- El asiento debe estar dentro de la capacidad de la sala.
- Si `precioPagado` no se proporciona, se utiliza el precio de la función.
- Las validaciones se ejecutan al crear y actualizar.
- Las operaciones de venta se ejecutan dentro de una transacción con bloqueo de la función para reducir condiciones de carrera.

## Notas técnicas

- Las eliminaciones son `softDelete`; TypeORM oculta los registros eliminados en consultas normales.
- `pelicula_genero` es generada por TypeORM con `@ManyToMany` y `@JoinTable`; no tiene módulo propio.
- `boleto` es una entidad intermedia propia porque almacena asiento y precio.
- Los emails duplicados se traducen a HTTP 409.
- `synchronize: true` es apropiado para la práctica/desarrollo, no para producción.

## Entrega sugerida

Sube el código a GitHub excluyendo `.env` y `node_modules`. Para el requisito de evidencia, ejecuta la aplicación y toma una captura de `/docs` mostrando los tags y endpoints.
