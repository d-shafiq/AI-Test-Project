# Sample API Project

A TypeScript-based REST API with service layer architecture.

## Project Structure

- `src/` - Source code
  - `controllers/` - HTTP request handlers
  - `services/` - Business logic layer
  - `models/` - Data models and types
  - `index.ts` - Application entry point

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test
```

## Architecture

The project follows a layered architecture:
1. **Controllers** - Handle HTTP requests and responses
2. **Services** - Contain business logic and data transformations
3. **Models** - Define TypeScript types and interfaces

## Key Patterns

- **Error Handling**: Use custom error classes extending Error
- **Async/await**: All async operations use async/await pattern
- **Type Safety**: Strict TypeScript mode enabled
- **Testing**: Jest for unit and integration tests
