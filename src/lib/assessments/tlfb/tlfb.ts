import type { TLFBDays, TLFBSession } from './types'
import type { TLFBSevenDayDrinks } from '$lib/utils/database-types'
import { ClientSideDatabase } from '$lib/utils/database'

const db = ClientSideDatabase.getInstance()

// A helper function to get the date string 'YYYY-MM-DD' format for a given number of days back
function getDateNDaysAgo(n: number): string {
    const date = new Date()
    date.setDate(date.getDate() - n)
    return date.toISOString().split('T')[0]
}

// A helper function to create the beverages object with dates for the last 7 days
function createBeveragesObject(): TLFBDays {
    const days: TLFBDays = []
    // Create keys for each day, from 1 to 7 days ago (yesterday to 7 days ago)
    for (let i = 1; i <= 7; i++) {
        days.push({
            date: getDateNDaysAgo(i),
            beverages: {
                wine: 0,
                strong_beer: 0,
                weak_beer: 0,
                spirit: 0
            }
        })
    }
    return days
}

// Returns a TLFB session with a timestamp and date-based keys for beverages for the past 7 days
export function createTLFBSession(): TLFBSession {
    return {
        timestamp: new Date().toISOString(),
        days: createBeveragesObject()
    }
}

// Calculate the total number of drinks across all days by adding up the number of drinks for each day
export function calculateTotalDrinks(days: TLFBDays): number {
    return days.reduce((total, day) => {
        return (
            total
            + day.beverages.wine
            + day.beverages.strong_beer
            + day.beverages.weak_beer
            + day.beverages.spirit
        )
    }, 0)
}

export async function addResult(session: TLFBSession): Promise<number> {
    try {
        const id = await db.create('sevenDayDrinks', {
            startDate: session.days[0].date,
            endDate: session.days[session.days.length - 1].date,
            drinks: calculateTotalDrinks(session.days),
            rawData: session
        })

        return id
    } catch (error) {
        return -1
    }
}

export async function getResults(id: number): Promise<TLFBSevenDayDrinks> {
    return (await db.read('sevenDayDrinks', id))[0] as TLFBSevenDayDrinks
}
