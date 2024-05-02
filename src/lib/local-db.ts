// db.ts
import Dexie, { type Collection, type Table, type TableSchema } from 'dexie'
import type { TLFBSession } from './assessments/tlfb/types'
import type { AASE12Feedback, AASE12Session } from './assessments/aase12/types'
import type { FiveStrategiesSession } from './assessments/refusal-strategies/types'
import type { BodyLanguageSession } from './assessments/body-language/types'
import type { PositiveThoughtsSession } from './assessments/positive-thoughts/types'
import type { CopeSession } from './assessments/cope/types'

export interface TLFBSevenDayDrinks {
  id?: number
  startDate: string
  endDate: string
  drinks: number
  rawData: TLFBSession
}

export interface AASE12Assessment {
  id?: number
  timestamp: string
  rawData: AASE12Session
  feedback: AASE12Feedback
}

export interface RefusalStrategiesAssessment {
  id?: number
  timestamp: string
  rawData: FiveStrategiesSession
}

export interface BodyLanguageAssessment {
  id?: number
  timestamp: string
  rawData: BodyLanguageSession
}

export interface PositiveThoughtsAssessment {
  id?: number
  timestamp: string
  rawData: PositiveThoughtsSession
}

export interface CopingAssessment {
  id?: number
  timestamp: string
  rawData: CopeSession
}

export interface ModuleVisit {
  id?: number
  timestamp: string
  module:
    | 'Register Intake'
    | 'Hazardous Drinking'
    | 'Risk Situations'
    | 'Five Principles'
    | 'Confident Body Language'
    | 'Relaxing Exercise'
    | 'Positive Thoughts'
    | 'Coping with Urges'
}

export interface PrivacySettings {
  id?: number
  usageHistory: boolean
  surveyData: boolean
  uniqueIdentificationCode: boolean
  uniqueIdentificationCodeValue: string
}

export interface ResearchData {
  sevenDayDrinks: TLFBSevenDayDrinks[]
  aaseAssessments: AASE12Assessment[]
  fiveStrategiesAssessments: RefusalStrategiesAssessment[]
  bodyLanguageAssessments: BodyLanguageAssessment[]
  positiveThoughtsAssessments: PositiveThoughtsAssessment[]
  copingAssessments: CopingAssessment[]
  moduleVisits: ModuleVisit[]
  privacySettings: PrivacySettings[] | undefined
}

export class TeleCoachDexie extends Dexie {
  // 'sessions' is added by dexie when declaring the stores()
  // We just tell the typing system this is the case
  sevenDayDrinks!: Table<TLFBSevenDayDrinks>
  aaseAssessments!: Table<AASE12Assessment>
  fiveStrategiesAssessments!: Table<RefusalStrategiesAssessment>
  bodyLanguageAssessments!: Table<BodyLanguageAssessment>
  positiveThoughtsAssessments!: Table<PositiveThoughtsAssessment>
  copingAssessments!: Table<CopingAssessment>
  moduleVisits!: Table<ModuleVisit>

  privacySettings!: Table<PrivacySettings>

  constructor() {
    super('TeleCoach User Data')
    this.version(6).stores({
      sevenDayDrinks: '++id, startDate, drinks',
      aaseAssessments: '++id, timestamp',
      fiveStrategiesAssessments: '++id, timestamp',
      bodyLanguageAssessments: '++id, timestamp',
      positiveThoughtsAssessments: '++id, timestamp',
      copingAssessments: '++id, timestamp',
      moduleVisits: '++id, timestamp',
      privacySettings: 'id',
    })
  }
}

export const db = new TeleCoachDexie()

export async function generateUUID() {
  const response = await fetch('/api/uuid-generator', {
    method: 'GET',
    headers: {
      'content-type': 'application/json',
    },
  })

  const newID = await response.text()
  void db.privacySettings.update(1, { uniqueIdentificationCodeValue: newID })

  return newID
}

export async function getPrivacySettings(): Promise<PrivacySettings> {
  try {
    const results = await db.privacySettings.where('id').equals(1).toArray()
    return results[0]
  }
  catch (error) {
    return {
      usageHistory: false,
      surveyData: false,
      uniqueIdentificationCode: false,
      uniqueIdentificationCodeValue: '',
    }
  }
}

export async function countTables(): Promise<number> {
  let count = 0

  for (const table of db.tables) {
    if ((await table.count()) > 0)
      count = count + 1
  }

  return count
}

export async function wipeTables(): Promise<void> {
  for (const table of db.tables)
    await table.clear()
}

export function getTableNames(): string[] {
  const names: string[] = []

  for (const table of db.tables)
    names.push(table.name)

  return names
}

export function getTableContent(table: string): Collection | undefined {
  try {
    return db.table(table).toCollection()
  }
  catch (error) {
    return undefined
  }
}

export function getSchema(table: string): TableSchema {
  return db.table(table).schema
}

export const defaultSettings: PrivacySettings = {
  id: 1,
  usageHistory: false,
  surveyData: false,
  uniqueIdentificationCode: false,
  uniqueIdentificationCodeValue: '',
}
