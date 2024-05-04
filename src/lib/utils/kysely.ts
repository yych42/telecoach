import type { ColumnType, Generated, JSONColumnType, Selectable } from 'kysely'
import type { AASE12Assessment, BodyLanguageAssessment, CopingAssessment, ModuleVisit, PositiveThoughtsAssessment, RefusalStrategiesAssessment, ResearchData, TLFBSevenDayDrinks } from './database-types'

interface UserTable {
  uuid: ColumnType<string, string, never>
  created_at: Generated<Date>
  modified_at: Generated<Date>
  sevenDayDrinks: JSONColumnType<TLFBSevenDayDrinks[]>
  aaseAssessments: JSONColumnType<AASE12Assessment[]>
  fiveStrategiesAssessments: JSONColumnType<RefusalStrategiesAssessment[]>
  bodyLanguageAssessments: JSONColumnType<BodyLanguageAssessment[]>
  positiveThoughtsAssessments: JSONColumnType<PositiveThoughtsAssessment[]>
  copingAssessments: JSONColumnType<CopingAssessment[]>
  moduleVisits: JSONColumnType<ModuleVisit[]>
}

export interface Database {
  users: UserTable
}

type User = Selectable<UserTable>
