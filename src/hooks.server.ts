import type { User } from '$lib/remote-db';
import { db } from '$lib/remote-db';
import { sql } from 'kysely';

export async function initTable() {
    const createTable = await db.schema
        .createTable('users')
        .ifNotExists()
        .addColumn('uuid', 'varchar', (cb) => cb.primaryKey())
        .addColumn('createdAt', sql`timestamp with time zone`, (cb) =>
            cb.defaultTo(sql`current_timestamp`)
        )
        .addColumn('modifiedAt', sql`timestamp with time zone`, (cb) =>
            cb.defaultTo(sql`current_timestamp`)
        )
        .addColumn('sevenDayDrinks', 'jsonb')
        .addColumn('aaseAssessments', 'jsonb')
        .addColumn('fiveStrategiesAssessments', 'jsonb')
        .addColumn('bodyLanguageAssessments', 'jsonb')
        .addColumn('positiveThoughtsAssessments', 'jsonb')
        .addColumn('copingAssessments', 'jsonb')
        .addColumn('moduleVisits', 'jsonb')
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
		uuid: 'test-user',
        sevenDayDrinks: '[]',
        aaseAssessments: '[]',
        fiveStrategiesAssessments: '[]',
        bodyLanguageAssessments: '[]',
        positiveThoughtsAssessments: '[]',
        copingAssessments: '[]',
        moduleVisits: '[]'
	})
	.executeTakeFirst()
	console.log(`Seeded "users" table with test data`)

	return {
		seeder
	}
}

async function prepareDB(): Promise<any> {
    let users: User[] = []

    try {
        users = await db.selectFrom('users').selectAll().execute()

        if (users.length === 0) {
            console.log('Table exists but is empty, seeding now...')
            await seed()
            users = await db.selectFrom('users').selectAll().execute()
        }
    } catch (e: any) {
        if (e.message === `relation "users" does not exist`) {
            console.log('Table does not exist, creating now...')

            await initTable()
        } else {
            throw e
        }
    }

    console.log('Database is ready')
    return users;
}

const setup = prepareDB();