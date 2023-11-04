// store.ts
import { writable } from 'svelte/store';

// Define the structure of each beverage record
type BeverageRecord = {
	wine: number;
	strong_beer: number;
	weak_beer: number;
	spirit: number;
};

// Define the structure for the beverages object
type Beverages = Record<string, BeverageRecord>;

// Define the structure of the store's state
interface ConsumptionState {
	timestamp: string;
	beverages: Beverages;
}

// A helper function to get the date string 'YYYY-MM-DD' format for a given number of days back
function getDateNDaysAgo(n: number): string {
	const date = new Date();
	date.setDate(date.getDate() - n);
	return date.toISOString().split('T')[0];
}

// A helper function to create the beverages object with dates for the last 7 days
function createBeveragesObject(): Beverages {
	const beverages: Beverages = {};
	// Create keys for each day, from 1 to 7 days ago (yesterday to 7 days ago)
	for (let i = 1; i <= 7; i++) {
		beverages[getDateNDaysAgo(i)] = {
			wine: 0,
			strong_beer: 0,
			weak_beer: 0,
			spirit: 0
		};
	}
	return beverages;
}

// Initialize the store with a timestamp and date-based keys for beverages for the past 7 days
export const consumptionStore = writable<ConsumptionState>({
	timestamp: new Date().toISOString(),
	beverages: createBeveragesObject()
});

export function updateConsumption(day: string, beverage: keyof BeverageRecord, amount: number) {
	consumptionStore.update((currentState) => {
		if (currentState.beverages[day]) {
			currentState.beverages[day][beverage] += amount;
		}
		return currentState;
	});
}
