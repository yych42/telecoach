import type { User } from '$lib/remote-db';
import { db, seed, initTable } from '$lib/remote-db';

async function prepareDB() {
    let users: User[] = [];
    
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

    console.log('Database is ready');
    console.log(users);
}
	
prepareDB();