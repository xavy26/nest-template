# nest-template

A NestJS REST API starter with JWT authentication, role-based access control, TypeORM on PostgreSQL, validated configuration and Swagger documentation. It is the base I use to start new backend services, so it favours a small, readable module layout over features.

> **Status:** starter template. It builds, but it is not production-ready as shipped (see [Known limitations](#known-limitations)).

## Features

- **Authentication:** `POST /api/auth/register` and `POST /api/auth/login`. Passwords are hashed with bcrypt and sessions use signed JWTs (Passport JWT strategy).
- **Role-based access control:** the `@Auth(...roles)` decorator combines JWT validation with a roles guard. Roles: `SUDO`, `SUPPORT`, `ADMIN`, `CASHIER`, `WAITER`, `COOK`.
- **User module:** CRUD endpoints under `/api/user`, linked one-to-one with the credentials entity.
- **Validated configuration:** environment variables are checked with Joi at startup; the app refuses to boot with missing values.
- **Request validation:** global `ValidationPipe` with `whitelist` and `forbidNonWhitelisted`, so unknown properties are rejected.
- **Consistent errors:** a global exception filter and typed error-response DTOs, reflected in Swagger.
- **Logging:** Winston logger wired into Nest as the application logger. An HTTP logging middleware exists in `src/common/middlewares` but is not registered yet.
- **API docs:** Swagger UI at `/doc` with bearer-auth support.

## Tech stack

NestJS 10 · TypeScript · TypeORM · PostgreSQL · Passport (JWT) · bcrypt · class-validator / class-transformer · Joi · Swagger (`@nestjs/swagger`) · Winston · Jest · pnpm

## Project structure

```text
src/
├── main.ts              # bootstrap: global prefix, pipes, filters, Swagger, CORS
├── app.module.ts
├── config/              # Joi schema, typed env, AppConfigService
├── database/            # TypeORM datasource factory
├── auth/                # register/login, JWT strategy, roles guard, decorators, DTOs
├── user/                # user entity, service, controller, DTOs
└── common/              # exception filter, response DTOs, logger, middlewares
```

## Getting started

### Prerequisites

- Node.js 20 or later
- pnpm
- A PostgreSQL instance (a `docker-compose.yaml` is included)

### Setup

```bash
git clone https://github.com/xavy26/nest-template.git
cd nest-template
pnpm install
cp .env.template .env
```

pnpm 10 and later skip dependency build scripts by default, and `bcrypt` needs its native build. If the app fails with a `bcrypt` loading error, run `pnpm approve-builds`, allow `bcrypt`, and reinstall.

### Environment variables

Copy `.env.template` to `.env` and adjust the values. Startup validation rejects missing required variables. The placeholders below are for local development only; use real secrets in any shared environment.

| Variable | Description | Example |
|---|---|---|
| `NODE_ENV` | `development`, `production` or `test` | `development` |
| `PORT` | HTTP port (default `3000`) | `3000` |
| `DB_TYPE` | Database type read by the config service | `postgres` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_NAME` | Database name | `postgres` |
| `DB_USERNAME` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | `change-me` |
| `BCRYPT_SIZE` | bcrypt-related setting (default `10`) | `10` |
| `BCRYPT_SALT` | bcrypt salt rounds (default `10`) | `10` |
| `BCRYPT_KEY` | Required application key | `change-me` |
| `JWT_SECRET` | Secret used to sign JWTs | `change-me` |
| `JWT_EXPIRATION` | Token lifetime | `24h` |

### Run

```bash
# 1. start PostgreSQL (uses DB_PASSWORD and DB_NAME from your .env)
docker compose up -d

# 2. start the API
pnpm run start:dev
```

- API base URL: `http://localhost:3000/api`
- Swagger UI: `http://localhost:3000/doc`

### Quick check

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstname":"Ada","lastname":"Lovelace","dni":"1234567890","email":"ada@example.com","password":"ChangeMe123!","role":"ADMIN","serviceId":"123e4567-e89b-12d3-a456-426614174000"}'

curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"ada@example.com","password":"ChangeMe123!"}'
```

`serviceId` is a required UUID in the registration DTO (a leftover from the system this template was extracted from). The value is validated but not otherwise used. See `src/auth/dto` for all validation rules.

## Scripts

| Command | Description |
|---|---|
| `pnpm run start:dev` | Run with file watching |
| `pnpm run build` | Compile to `dist/` |
| `pnpm run start:prod` | Run the compiled build |
| `pnpm run lint` | ESLint with auto-fix |
| `pnpm run format` | Prettier |
| `pnpm run test` | Unit tests (Jest) |
| `pnpm run test:e2e` | End-to-end tests (Supertest) |

## Testing

The project ships Jest and Supertest configuration, but **no project-specific tests yet**. `pnpm run test` finds no spec files and exits with an error, and the e2e file is the unmodified Nest sample, which expects a `GET /` route that this app does not define. Treat the testing setup as scaffolding to build on.

## Known limitations

- `synchronize: true` is enabled in the TypeORM config (`src/database/datasource.ts`). It is convenient in development, but replace it with migrations before using this in production.
- In production the database connection uses SSL with `rejectUnauthorized: false`. Supply a proper CA before deploying.
- The Swagger title and the `package.json` name are leftovers from the project this template was extracted from.
- `PATCH /api/auth/update/:id`, `DELETE /api/auth/delete/:id` and several `/api/user` routes (`create`, `update`) are not protected by `@Auth`. The auth update and delete routes are also hidden from Swagger. Add guards before exposing them.
