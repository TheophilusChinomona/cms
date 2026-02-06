const path = require('path');

module.exports = ({ env }) => {
  const client = env('DATABASE_CLIENT', 'sqlite');

  // Use SQLite for cPanel (easier setup)
  // For production, you can switch to PostgreSQL if your cPanel supports it
  if (client === 'sqlite') {
    return {
      connection: {
        client: 'sqlite',
        connection: {
          filename: path.join(__dirname, '..', 'data', '.db'),
        },
        useNullAsDefault: true,
      },
    };
  }

  // PostgreSQL configuration (if using cPanel's PostgreSQL)
  if (client === 'postgres') {
    return {
      connection: {
        client: 'postgres',
        connection: {
          host: env('DATABASE_HOST', 'localhost'),
          port: env.int('DATABASE_PORT', 5432),
          database: env('DATABASE_NAME', 'blackeagle_strapi'),
          user: env('DATABASE_USERNAME', 'strapi'),
          password: env('DATABASE_PASSWORD', 'blackeagle123'),
          schema: env('DATABASE_SCHEMA', 'public'),
          ssl: {
            rejectUnauthorized: env.bool('DATABASE_SSL_SELF', false),
          },
        },
      },
    };
  }

  throw new Error('Unsupported database client');
};
