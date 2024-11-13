import { sql } from 'kysely'
import { ServerSideDatabase } from '$lib/utils/database'
import { POSTGRES_URL } from '$env/static/private'

if (POSTGRES_URL) {
    async function prepareDB() {
        const db = ServerSideDatabase.getInstance()
        try {
            await db.read('users')
        } catch (e) {
            if ((e as Error).message === 'relation "users" does not exist') {
                await db.db.schema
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
            } else {
                throw new Error('Error while creating tab')
            }
        }
    }

    await prepareDB()
} else {
    // Run in env-less mode
    console.warn('Running in env-less mode')
}
