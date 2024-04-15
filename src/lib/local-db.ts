// db.ts
import Dexie, { type Table } from 'dexie';
import type { TLFBSession } from './assessments/tlfb/types';
import type { AASE12Session, AASE12Feedback } from './assessments/aase12/types';
import type { FiveStrategiesSession } from './assessments/refusal-strategies/types';
import type { BodyLanguageSession } from './assessments/body-language/types';
import type { PositiveThoughtsSession } from './assessments/positive-thoughts/types';
import type { CopeSession } from './assessments/cope/types';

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

export interface RefusalStrategiesAssessment {
	id?: number;
	timestamp: string;
	rawData: FiveStrategiesSession;
}

export interface BodyLanguageAssessment {
	id?: number;
	timestamp: string;
	rawData: BodyLanguageSession;
}

export interface PositiveThoughtsAssessment {
	id?: number;
	timestamp: string;
	rawData: PositiveThoughtsSession;
}

export interface CopeAssessment {
	id?: number;
	timestamp: string;
	rawData: CopeSession;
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

export interface ResearchData {
	sevenDayDrinks: TLFBSevenDayDrinks[];
	aaseAssessments: AASE12Assessment[];
	fiveStrategiesAssessments: RefusalStrategiesAssessment[];
	bodyLanguageAssessments: BodyLanguageAssessment[];
	positiveThoughtsAssessments: PositiveThoughtsAssessment[];
	copingAssessments: CopeAssessment[];
}

export class TeleCoachDexie extends Dexie {
	// 'sessions' is added by dexie when declaring the stores()
	// We just tell the typing system this is the case
	sevenDayDrinks!: Table<TLFBSevenDayDrinks>;
	aaseAssessments!: Table<AASE12Assessment>;
	fiveStrategiesAssessments!: Table<RefusalStrategiesAssessment>;
	bodyLanguageAssessments!: Table<BodyLanguageAssessment>;
	positiveThoughtsAssessments!: Table<PositiveThoughtsAssessment>;
	copingAssessments!: Table<CopeAssessment>;

	constructor() {
		super('TeleCoach User Data');
		this.version(6).stores({
			// Primary key and indexed props
			sevenDayDrinks: '++id, startDate, drinks',
			aaseAssessments: '++id, timestamp',
			fiveStrategiesAssessments: '++id, timestamp',
			bodyLanguageAssessments: '++id, timestamp',
			positiveThoughtsAssessments: '++id, timestamp',
			copingAssessments: '++id, timestamp',
			moduleVisits: '++id, timestamp'
		});
	}
}

export const db = new TeleCoachDexie();
