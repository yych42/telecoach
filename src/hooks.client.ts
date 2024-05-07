import { ClientSideDatabase } from '$lib/utils/database'
import { privacySettings } from '$lib/stores'

const db = ClientSideDatabase.getInstance()
const settings = await db.getPrivacySettings()

if (settings)
  privacySettings.set(settings)

privacySettings.subscribe((value) => {
  db.update('privacySettings', 1, value).catch((error) => {
    console.error(error)
  })
})
