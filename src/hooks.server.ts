import { sql } from 'kysely'
import { db } from '$lib/remote-db'

async function prepareDB() {
  try {
    await db.selectFrom('users').selectAll().execute()
  }
  catch (e) {
    if ((e as Error).message === 'relation "users" does not exist') {
      // console.log('Table does not exist, creating now...');

      await db.schema
        .createTable('users')
        .ifNotExists()
        .addColumn('uuid', 'varchar', cb => cb.primaryKey())
        .addColumn('createdAt', sql`timestamp with time zone`, cb =>
          cb.defaultTo(sql`current_timestamp`))
        .addColumn('modifiedAt', sql`timestamp with time zone`, cb =>
          cb.defaultTo(sql`current_timestamp`))
        .addColumn('sevenDayDrinks', 'jsonb')
        .addColumn('aaseAssessments', 'jsonb')
        .addColumn('fiveStrategiesAssessments', 'jsonb')
        .addColumn('bodyLanguageAssessments', 'jsonb')
        .addColumn('positiveThoughtsAssessments', 'jsonb')
        .addColumn('copingAssessments', 'jsonb')
        .addColumn('moduleVisits', 'jsonb')
        .execute()
    }
    else {
      throw (e as Error)
    }
  }
}

await prepareDB()
