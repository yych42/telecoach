// db.ts
import Dexie, { type Table } from 'dexie';
import type { TLFBSession } from './assessments/tlfb/types';

export interface TLFBSevenDayDrinks {
	id?: number;
	startDate: string;
	endDate: string;
	drinks: number;
	rawData: TLFBSession;
}

export class TeleCoachDexie extends Dexie {
	// 'sessions' is added by dexie when declaring the stores()
	// We just tell the typing system this is the case
	sevenDayDrinks!: Table<TLFBSevenDayDrinks>;

	constructor() {
		super('TeleCoach User Data');
		this.version(1).stores({
			sevenDayDrinks: '++id, startDate, drinks' // Primary key and indexed props
		});
	}
}

export const db = new TeleCoachDexie();
