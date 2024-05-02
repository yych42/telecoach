import type { RequestHandler } from './$types'
import { isUUIDInUse } from '$lib/remote-db'

export const GET: RequestHandler = async () => {
  const id = await runValidator(crypto.randomUUID())

  return new Response(String(id))
}

async function runValidator(id: string) {
  if (await isUUIDInUse(id))
    return runValidator(crypto.randomUUID())
  else
    return id
}
