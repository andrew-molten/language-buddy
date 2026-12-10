import * as Path from 'node:path'
import * as URL from 'node:url'

const __filename = URL.fileURLToPath(import.meta.url)
const __dirname = Path.dirname(__filename)

function enableForeignKeys(connection, done) {
  try {
    connection.pragma('foreign_keys = ON')
  } catch (error) {
    return done(error, connection)
  }
  done(null, connection)
}

export default {
  development: {
    client: 'better-sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: Path.join(__dirname, 'dev.sqlite3'),
    },
    pool: {
      afterCreate: enableForeignKeys,
    },
  },

  test: {
    client: 'better-sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: ':memory:',
    },
    migrations: {
      directory: Path.join(__dirname, 'migrations'),
    },
    seeds: {
      directory: Path.join(__dirname, 'seeds'),
    },
    pool: {
      afterCreate: enableForeignKeys,
    },
  },

  production: {
    client: 'better-sqlite3',
    useNullAsDefault: true,
    connection: {
      filename: '/app/storage/prod.sqlite3',
    },
    pool: {
      afterCreate: enableForeignKeys,
    },
  },
}
