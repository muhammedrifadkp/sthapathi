# Database Migrations

This directory contains SQL migration files for the application database.

## Migration Files

- `001_create_migration_table.sql` - Creates the migrations tracking table
- `002_create_reviews_table.sql` - Creates the reviews table

## Running Migrations

To run all pending migrations:

```bash
npm run migrate
```

This will:
1. Create the migrations table if it doesn't exist
2. Run any migration files that haven't been executed yet
3. Track completed migrations in the migrations table

## Monitoring Connections

To monitor MySQL connections and check for potential leaks:

```bash
npm run monitor
```

This will show:
- All current connections
- Number of sleep connections
- Long-running connections
- Recommendations for optimization

## Cleaning Up Connections

To kill long-running sleep connections (>60 seconds):

```bash
npm run cleanup
```

This helps prevent connection leaks by terminating idle connections.

## Migration Best Practices

1. Always create new migration files with incremental numbers
2. Use descriptive names for migration files
3. Test migrations in development before applying to production
4. Keep migrations small and focused
5. Never modify existing migration files - create new ones for changes