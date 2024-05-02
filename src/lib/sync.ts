import IDBExportImport from 'indexeddb-export-import'
import {
  type ResearchData,
  db,
  generateUUID,
  getPrivacySettings,
} from './local-db'

export function exportDB(): Promise<string> {
  return new Promise((resolve, reject) => {
    db.open()
      .then(() => {
        const idbDatabase = db.backendDB()

        // eslint-disable-next-line ts/no-unsafe-call, ts/no-unsafe-member-access
        IDBExportImport.exportToJsonString(
          idbDatabase,
          (err: string, jsonString: string) => {
            if (err) {
              console.error(err)
              reject(err)
            }
            else {
              resolve(jsonString)
            }
          },
        )
      })
      .catch((e) => {
        console.error(`Could not connect. ${e}`)
        reject(e)
      })

    setTimeout(() => {
      resolve('Timed out')
    }, 1000)
  })
}

export async function exportTable(tableName: string): Promise<unknown[]> {
  return (await db.table(tableName).toArray()) as unknown[]
}

export async function uploadLocalDB() {
  try {
    const privacySettings = await getPrivacySettings()
    if (privacySettings.surveyData) {
      const body = await exportDB()
      const parsed: ResearchData = (await JSON.parse(body)) as ResearchData

      if (
        parsed.privacySettings != null
        && !parsed.privacySettings[0].uniqueIdentificationCode
      ) {
        parsed.privacySettings[0].uniqueIdentificationCodeValue
          = await generateUUID()
      }

      const response = await fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify(parsed),
        headers: {
          'content-type': 'application/json',
        },
      })

      if (response.ok)
        return true
      else
        return false
    }
  }
  catch (error) {
    console.error(error)
  }
}
