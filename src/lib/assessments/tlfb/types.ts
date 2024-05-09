/**
 * Structure defining each beverage record with the quantities of various types of alcohol.
 */
export interface BeverageRecord {
    wine: number
    strong_beer: number
    weak_beer: number
    spirit: number
}

export interface DailyConsumption {
    date: string
    beverages: BeverageRecord
}

/**
 * An array object holding beverage consumption records in the past 7 days keyed by date strings in the format 'YYYY-MM-DD'.
 */
export type TLFBDays = DailyConsumption[]

/**
 * Interface representing a session of Timeline Followback (TLFB) with a timestamp and associated beverage consumption in the past 7 days.
 */
export interface TLFBSession {
    /**
     * The timestamp for the session, represented as a string.
     */
    timestamp: string

    /**
     * Collection of beverage records, indexed by date.
     */
    days: TLFBDays
}
