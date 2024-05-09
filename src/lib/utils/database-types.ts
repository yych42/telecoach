import type { TLFBSession } from '../assessments/tlfb/types'
import type { AASE12Feedback, AASE12Session } from '../assessments/aase12/types'
import type { FiveStrategiesSession } from '../assessments/refusal-strategies/types'
import type { BodyLanguageSession } from '../assessments/body-language/types'
import type { PositiveThoughtsSession } from '../assessments/positive-thoughts/types'
import type { CopeSession } from '../assessments/cope/types'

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

export type DBItem =
    | TLFBSevenDayDrinks
    | AASE12Assessment
    | RefusalStrategiesAssessment
    | BodyLanguageAssessment
    | PositiveThoughtsAssessment
    | CopingAssessment
    | ModuleVisit
    | PrivacySettings

export interface ResearchData {
    uuid: string | undefined
    sevenDayDrinks: TLFBSevenDayDrinks[] | undefined
    aaseAssessments: AASE12Assessment[] | undefined
    fiveStrategiesAssessments: RefusalStrategiesAssessment[] | undefined
    bodyLanguageAssessments: BodyLanguageAssessment[] | undefined
    positiveThoughtsAssessments: PositiveThoughtsAssessment[] | undefined
    copingAssessments: CopingAssessment[] | undefined
    moduleVisits: ModuleVisit[] | undefined
    privacySettings: PrivacySettings[] | undefined
}

export type TableNames = keyof ResearchData
