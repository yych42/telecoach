import { ClientSideDatabase } from '$lib/utils/database'
import { privacySettings } from '$lib/stores'

async function setupLocal() {
    const db = ClientSideDatabase.getInstance()
    const settings = await db.getPrivacySettings()

    if (settings) privacySettings.set(settings)

    privacySettings.subscribe((value) => {
        db.update('privacySettings', 1, value).then(() => {
            if (value.uniqueIdentificationCode
                && !value.uniqueIdentificationCodeValue) {
                db.generateUUID().catch((error) => {
                    console.error(error)
                })
            }
        }).catch((error) => {
            console.error(error)
        })
    })
}

void setupLocal()
