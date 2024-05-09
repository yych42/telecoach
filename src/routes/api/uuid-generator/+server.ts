import type { RequestHandler } from './$types'
import { ServerSideDatabase } from '$lib/utils/database'

export const GET: RequestHandler = async () => {
    const db = ServerSideDatabase.getInstance()
    const id = await db.runValidator(crypto.randomUUID())

    return new Response(String(id))
}
