import type { TLFBSession, TLFBDays } from './types';
import { db, type TLFBSevenDayDrinks } from '$lib/local-db';

// A helper function to get the date string 'YYYY-MM-DD' format for a given number of days back
function getDateNDaysAgo(n: number): string {
	const date = new Date();
	date.setDate(date.getDate() - n);
	return date.toISOString().split('T')[0];
}

// A helper function to create the beverages object with dates for the last 7 days
function createBeveragesObject(): TLFBDays {
	const days: TLFBDays = [];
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
		});
	}
	return days;
}

// Returns a TLFB session with a timestamp and date-based keys for beverages for the past 7 days
export function createTLFBSession(): TLFBSession {
	return {
		timestamp: new Date().toISOString(),
		days: createBeveragesObject()
	};
}

// Calculate the total number of drinks across all days by adding up the number of drinks for each day
export function calculateTotalDrinks(days: TLFBDays): number {
	return days.reduce((total, day) => {
		return (
			total +
			day.beverages.wine +
			day.beverages.strong_beer +
			day.beverages.weak_beer +
			day.beverages.spirit
		);
	}, 0);
}

export async function addResult(session: TLFBSession): Promise<number> {
	try {
		// Add the new friend!
		const id = await db.sevenDayDrinks.add({
			startDate: session.days[0].date,
			endDate: session.days[session.days.length - 1].date,
			drinks: calculateTotalDrinks(session.days),
			rawData: session
		});

		console.log(`Successfully added. Got id ${id}`);
		return id;
	} catch (error) {
		console.log(`Failed to add for ${session.timestamp}: ${error}`);
		return -1;
	}
}

export async function getResults(id: number): Promise<TLFBSevenDayDrinks[]> {
	try {
		const results = await db.sevenDayDrinks.where('id').equals(id).toArray();
		console.log(`Successfully retrieved ${results.length} results`);
		return results;
	} catch (error) {
		console.log(`Failed to retrieve result ${id}: ${error}`);
		return [];
	}
}
