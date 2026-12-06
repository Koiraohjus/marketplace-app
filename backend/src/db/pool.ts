import pg from 'pg'

const { Pool } = pg

export const pool = new Pool({
  host: 'localhost',
  port: 5434,
  user: 'postgres',
  password: 'postgres',
  database: 'marketplace'
})