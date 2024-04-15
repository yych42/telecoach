import type { Generated, JSONColumnType, Selectable } from 'kysely';
import { createKysely } from '@vercel/postgres-kysely'
import { CamelCasePlugin, sql } from 'kysely'
import type { ResearchData } from './local-db';

interface UserTable {
  id: Generated<number>;
  created_at: Generated<Date>;
  data: JSONColumnType<ResearchData>;
}

export interface Database {
  users: UserTable;
}

export type User = Selectable<UserTable>

export const db = createKysely<Database>({}, {
  plugins: [new CamelCasePlugin()],
})
export { sql } from 'kysely'

export async function initTable() {
  const createTable = await db.schema
    .createTable('users')
    .ifNotExists()
    .addColumn('id', 'serial', (cb) => cb.primaryKey())
    .addColumn('createdAt', sql`timestamp with time zone`, (cb) =>
      cb.defaultTo(sql`current_timestamp`)
    )
    .addColumn('data', 'jsonb')
    .execute()
  console.log(`Created "users" table`)

  return {
    createTable
  }
}

export async function seed() {
  const seeder = await db
    .insertInto('users')
    .values({
      data: {
        sevenDayDrinks: [],
        aaseAssessments: [],
        fiveStrategiesAssessments: [],
        bodyLanguageAssessments: [],
        positiveThoughtsAssessments: [],
        copeAssessments: [],
        moduleVisits: []
      }
    })
    .executeTakeFirst()
  console.log(`Seeded "users" table with test data`)

  return {
    seeder
  }
}