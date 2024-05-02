import { json } from '@sveltejs/kit'
import type { RequestHandler } from './$types'
import type { ResearchData } from '$lib/local-db'
import { uploadDB } from '$lib/remote-db'

export const POST: RequestHandler = async ({ request }) => {
  const jsonData: ResearchData = JSON.parse(
    await request.text(),
  ) as ResearchData

  if (!jsonData.privacySettings?.[0]?.usageHistory)
    jsonData.moduleVisits = []

  const uuid
    = jsonData.privacySettings?.[0]?.uniqueIdentificationCodeValue ?? ''

  delete jsonData.privacySettings
  const result = uploadDB(jsonData, uuid)

  return json(result)
}
