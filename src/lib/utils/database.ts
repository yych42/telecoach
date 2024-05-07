import IDBExportImport from 'indexeddb-export-import'
import type { Collection, TableSchema } from 'dexie'
import type { DeleteResult, InsertResult, Kysely, UpdateResult } from 'kysely'
import { CamelCasePlugin } from 'kysely'
import { createKysely } from '@vercel/postgres-kysely'
import { TeleCoachDexie } from './dexie'
import { DatabaseError } from './errors'
import type { DBItem, PrivacySettings, ResearchData, TableNames } from './database-types'
import type { Database } from './kysely'

export abstract class AbstractDatabase {
  abstract create(table: string, object: object): Promise<any>
  abstract read(table: string, id?: string | number): Promise<DBItem[]>
  abstract update(table: string, id: string | number, object: object): Promise<any>
  abstract delete(table: string, id: string | number): Promise<any>
  abstract upload(data?: ResearchData, id?: string): void
}

export class ClientSideDatabase extends AbstractDatabase {
  db: TeleCoachDexie
  private static instance: ClientSideDatabase

  private constructor() {
    super()

    this.db = new TeleCoachDexie()
  }

  static getInstance(): ClientSideDatabase {
    if (!ClientSideDatabase.instance)
      ClientSideDatabase.instance = new ClientSideDatabase()

    return ClientSideDatabase.instance
  }

  async create(table: string, object: object): Promise<number> {
    return (await this.db.table(table).add(object)) as number
  }

  async read(table: string, id?: number): Promise<DBItem[]> {
    if (id && typeof id == 'number') {
      try {
        const dataArray = await this.db.table(table).where('id').equals(id).toArray()
        if (!dataArray.length) {
          throw new DatabaseError({
            name: 'UNKNOWN_ERROR',
            message: 'An unknown error occurred while reading from the database.',
          })
        }

        return dataArray as DBItem[]
      }
      catch (e) {
        if (e instanceof DatabaseError)
          throw e
      }
    }

    return await this.db.table(table).toArray() as DBItem[]
  }

  async update(table: string, id: number, object: object): Promise<void> {
    await this.db.table(table).put(object, id)
  }

  async delete(table: string, id: number): Promise<void> {
    return this.db.table(table).delete(id)
  }

  // Implementation specific to the client-side database (e.g., IndexedDB)
  exportDB(): Promise<string> {
    return new Promise((resolve, reject) => {
      this.db.open()
        .then(() => {
          const idbDatabase = this.db.backendDB()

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

  async optOutUsage(): Promise<boolean> {
    try {
      const privacySettings = await this.getPrivacySettings()

      if (privacySettings) {
        privacySettings.usageHistory = false
        await this.update('privacySettings', 1, privacySettings)

        const body = await this.exportDB()
        const parsed = (await JSON.parse(body)) as ResearchData

        if (parsed.privacySettings && (!privacySettings.uniqueIdentificationCode || !privacySettings.uniqueIdentificationCodeValue))
          parsed.privacySettings[0].uniqueIdentificationCodeValue = await this.generateUUID()

        await fetch('/api/sync', {
          method: 'POST',
          body: JSON.stringify(parsed),
          headers: {
            'content-type': 'application/json',
          },
        })

        return true
      }
    }
    catch (error) {
      console.error(error)
    }

    return false
  }

  async upload() {
    try {
      const privacySettings = await this.getPrivacySettings()

      if (privacySettings && privacySettings.surveyData) {
        const body = await this.exportDB()
        const parsed = (await JSON.parse(body)) as ResearchData

        if (parsed.privacySettings && (!privacySettings.uniqueIdentificationCode || !privacySettings.uniqueIdentificationCodeValue))
          parsed.privacySettings[0].uniqueIdentificationCodeValue = await this.generateUUID()

        await fetch('/api/sync', {
          method: 'POST',
          body: JSON.stringify(parsed),
          headers: {
            'content-type': 'application/json',
          },
        })
      }
    }
    catch (error) {
      console.error(error)
    }
  }

  async generateUUID() {
    const response = await fetch('/api/uuid-generator', {
      method: 'GET',
      headers: {
        'content-type': 'application/json',
      },
    })

    const newID = await response.text()
    void this.db.privacySettings.update(1, { uniqueIdentificationCodeValue: newID })

    return newID
  }

  async getPrivacySettings(): Promise<PrivacySettings> {
    const results = this.db.privacySettings.where('id').equals(1).toArray()
    return (await results)[0]
  }

  async countTables(): Promise<number> {
    let count = 0

    for (const table of this.db.tables) {
      if ((await table.count()) > 0)
        count = count + 1
    }

    return count
  }

  async wipeTables(): Promise<void> {
    for (const table of this.db.tables)
      await table.clear()

    void this.db.delete().then(() => this.db.open())
  }

  getTableNames(): string[] {
    const names: string[] = []

    for (const table of this.db.tables)
      names.push(table.name)

    return names
  }

  getTableContent(table: string): Collection | undefined {
    try {
      return this.db.table(table).toCollection()
    }
    catch (error) {
      return undefined
    }
  }

  getSchema(table: string): TableSchema {
    return this.db.table(table).schema
  }
}

export class ServerSideDatabase extends AbstractDatabase {
  db: Kysely<any>

  private static instance: ServerSideDatabase

  private constructor() {
    super()

    this.db = createKysely<Database>(
      {},
      {
        plugins: [new CamelCasePlugin()],
      },
    )
  }

  static getInstance(): ServerSideDatabase {
    if (!ServerSideDatabase.instance)
      ServerSideDatabase.instance = new ServerSideDatabase()

    return ServerSideDatabase.instance
  }

  async create(table: string, object: object): Promise<InsertResult> {
    return this.db.insertInto('users').values(object).executeTakeFirst()
  }

  async read(table: string, id?: string): Promise<DBItem[]> {
    const ref = this.db.dynamic.ref.bind(this.db.dynamic)

    if (id && typeof id == 'string') {
      try {
        const data = await this.db.selectFrom('users').select(ref<TableNames>(table)).where('uuid', '=', id).executeTakeFirst()
        if (!data) {
          throw new DatabaseError({
            name: 'UNKNOWN_ERROR',
            message: 'An unknown error occurred while reading from the database.',
          })
        }

        return data[table as TableNames] as DBItem[]
      }
      catch (e) {
        if (e instanceof DatabaseError)
          throw e
      }
    }

    const data = await this.db.selectFrom('users').select(ref<TableNames>(table)).execute()
    return data.map(item => item[table as TableNames] as unknown as DBItem)
  }

  async update(table: string, id: string, object: object): Promise<UpdateResult> {
    return this.db
      .updateTable('users')
      .set(object)
      .where('id', '=', id)
      .executeTakeFirst()
  }

  async delete(table: string, id: string): Promise<DeleteResult> {
    return this.db
      .deleteFrom('users')
      .where('uuid', '=', id)
      .executeTakeFirst()
  }

  // Implementation specific to the server-side database (e.g., PostgreSQL, MySQL)
  async runValidator(id: string): Promise<string> {
    if (await this.isUUIDInUse(id))
      return this.runValidator(crypto.randomUUID())
    else
      return id
  }

  private async isUUIDInUse(uuid: string) {
    const result = await this.db
      .selectFrom('users')
      .select('uuid')
      .where('uuid', '=', uuid)
      .execute()

    return result.length > 0
  }

  async upload(data: ResearchData, id: string) {
    await this.db
      .insertInto('users')
      .values({
        uuid: id,
        sevenDayDrinks: JSON.stringify(data.sevenDayDrinks),
        aaseAssessments: JSON.stringify(data.aaseAssessments),
        fiveStrategiesAssessments: JSON.stringify(data.fiveStrategiesAssessments),
        bodyLanguageAssessments: JSON.stringify(data.bodyLanguageAssessments),
        positiveThoughtsAssessments: JSON.stringify(
          data.positiveThoughtsAssessments,
        ),
        copingAssessments: JSON.stringify(data.copingAssessments),
        moduleVisits: JSON.stringify(data.moduleVisits),
      })
      .onConflict(oc =>
        oc.column('uuid').doUpdateSet({
          modified_at: new Date(),
          sevenDayDrinks: JSON.stringify(data.sevenDayDrinks),
          aaseAssessments: JSON.stringify(data.aaseAssessments),
          fiveStrategiesAssessments: JSON.stringify(
            data.fiveStrategiesAssessments,
          ),
          bodyLanguageAssessments: JSON.stringify(data.bodyLanguageAssessments),
          positiveThoughtsAssessments: JSON.stringify(
            data.positiveThoughtsAssessments,
          ),
          copingAssessments: JSON.stringify(data.copingAssessments),
          moduleVisits: JSON.stringify(data.moduleVisits),
        }),
      )
      .execute()
  }
}
