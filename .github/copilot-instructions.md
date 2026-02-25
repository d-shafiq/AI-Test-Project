# Copilot Instructions for Sample API Project

## Architecture Overview

This is a **layered TypeScript REST API** with clear separation of concerns:

```
HTTP Request → Controllers → Services → Models
   (src/controllers/)  (src/services/)  (src/models/)
```

**Key principle**: Logic flows downward; services never call controllers.

### Layer Responsibilities

- **Controllers** (`src/controllers/`): Parse HTTP requests, delegate to services, format responses
- **Services** (`src/services/`): Business logic, data validation, state management
- **Models** (`src/models/`): TypeScript types, interfaces, custom error classes

## Critical Patterns & Conventions

### Error Handling
- Custom error classes extend `Error` (e.g., `ValidationError` in `src/models/User.ts`)
- Controllers catch errors and return appropriate HTTP status codes (400 for validation, 500 for server errors)
- Services throw errors; controllers handle them

### Async Patterns
- All async operations use `async/await` (not promises or callbacks)
- Example: `userService.list()` returns `Promise<User[]>` with async implementation

### Type Safety
- Strict TypeScript mode enabled (`tsconfig.json`: `"strict": true`)
- Use interfaces for DTOs (e.g., `CreateUserDTO` in `src/models/User.ts`)
- Always type function parameters and return values

### Data Management
- Services manage data via `Map<string, T>` for in-memory storage (see `userService`)
- UUIDs generated for resource IDs using `uuid.v4()`
- Timestamps use native `Date` objects

## Development Workflow

### Building & Running
```bash
npm run build    # Compile TypeScript → dist/
npm run dev      # Live development with ts-node
npm start        # Run compiled production code
npm test         # Jest unit tests
```

### Output Directory
- TypeScript compiles to `dist/` (set in `tsconfig.json`)
- Entry point: `src/index.ts` → `dist/index.js`

### Port Configuration
- Default port: 3000 (configurable via `PORT` env var in `src/index.ts`)

## Project-Specific Practices

1. **Service Initialization**: Services are typically instantiated as singletons (see `export const userService = new UserService()`)
2. **Controller Methods**: Async methods match HTTP verbs (`.list()`, `.getById()`, `.create()`)
3. **DTO Pattern**: Separate read/write models (e.g., `CreateUserDTO` vs `User` interface)
4. **Testing**: Jest configured; test files should mirror src structure with `.test.ts` suffix

## File Structure Conventions

```
src/
  index.ts                           # Express app setup, route definitions
  models/
    User.ts                          # Interfaces, DTOs, custom errors
  services/
    userService.ts                   # Business logic for users
  controllers/
    userController.ts                # HTTP handlers for user endpoints
```

**Naming**: 
- Services: `[entity]Service.ts` (e.g., `userService.ts`)
- Controllers: `[entity]Controller.ts` (e.g., `userController.ts`)
- Models: `[Entity].ts` (PascalCase, e.g., `User.ts`)

## Key Dependencies

- **Express**: HTTP server framework
- **TypeScript**: Language and compiler
- **Jest**: Testing framework
- **uuid**: Generate unique identifiers

## Integration Points

- All routes defined in `src/index.ts` using Express app
- Controllers are wired to Express routes directly
- Services maintain their own data state (no external DB configured)

---

**Note**: When adding new features, maintain this layered structure. Keep business logic in services, HTTP concerns in controllers, and type definitions in models.
