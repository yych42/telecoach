import { json } from '@sveltejs/kit'
import type { RequestHandler } from './$types'
import type { ResearchData } from '$lib/utils/database-types'
import { ServerSideDatabase } from '$lib/utils/database'

export const POST: RequestHandler = async ({ request }) => {
    const db = ServerSideDatabase.getInstance()

    const jsonData: ResearchData = JSON.parse(
        await request.text()
    ) as ResearchData

    if (!jsonData.privacySettings?.[0]?.usageHistory) jsonData.moduleVisits = []

    const uuid
        = jsonData.privacySettings?.[0]?.uniqueIdentificationCodeValue ?? ''

    delete jsonData.privacySettings
    const result = db.upload(jsonData, uuid)

    return json(result)
}
