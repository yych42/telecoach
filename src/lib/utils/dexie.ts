import Dexie, { type Table } from 'dexie'
import type {
    AASE12Assessment,
    BodyLanguageAssessment,
    CopingAssessment,
    ModuleVisit,
    PositiveThoughtsAssessment,
    PrivacySettings,
    RefusalStrategiesAssessment,
    TLFBSevenDayDrinks
} from './database-types'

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
            privacySettings: 'id'
        })
    }
}
