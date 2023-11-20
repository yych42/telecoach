// db.ts
import Dexie, { type Table } from 'dexie';
import type { TLFBSession } from './assessments/tlfb/types';
import type { AASE12Session, AASE12Feedback } from './assessments/aase12/types';

export interface TLFBSevenDayDrinks {
	id?: number;
	startDate: string;
	endDate: string;
	drinks: number;
	rawData: TLFBSession;
}

export interface AASE12Assessment {
	id?: number;
	timestamp: string;
	rawData: AASE12Session;
	feedback: AASE12Feedback;
}

export interface ModuleVisit {
	id?: number;
	timestamp: string;
	module:
		| 'Register Intake'
		| 'Hazardous Drinking'
		| 'Risk Situations'
		| 'Five Principles'
		| 'Confident Body Language'
		| 'Relaxing Exercise'
		| 'Positive Thoughts'
		| 'Coping with Urges';
}

export class TeleCoachDexie extends Dexie {
	// 'sessions' is added by dexie when declaring the stores()
	// We just tell the typing system this is the case
	sevenDayDrinks!: Table<TLFBSevenDayDrinks>;
	aaseAssessments!: Table<AASE12Assessment>;

	constructor() {
		super('TeleCoach User Data');
		this.version(2).stores({
			// Primary key and indexed props
			sevenDayDrinks: '++id, startDate, drinks',
			aaseAssessments: '++id, timestamp',
			moduleVisits: '++id, timestamp'
		});
	}
}

export const db = new TeleCoachDexie();
