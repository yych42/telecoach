import type { AASE12Item, AASE12Session, AASE12Subscale, AASE12Feedback } from './types';
import { db, type AASE12Assessment } from '$lib/local-db';

// The function to run AASE analysis
export function runAASEAnalysis(session: AASE12Session): AASE12Feedback {
	let scores = {
		'Negative Affect': 0,
		'Social Positive': 0,
		'Physical and Other concerns': 0,
		'Craving and Urges': 0
	};
	let count = {
		'Negative Affect': 0,
		'Social Positive': 0,
		'Physical and Other concerns': 0,
		'Craving and Urges': 0
	};

	// Calculate the total scores for each subscale
	session.items.forEach((item) => {
		scores[item.subscale] += item.value;
		count[item.subscale]++;
	});

	// Calculate the average scores
	for (let key in scores) {
		scores[key] = scores[key] / count[key];
	}

	// Check the criteria
	if (
		scores['Negative Affect'] === scores['Social Positive'] &&
		scores['Social Positive'] === scores['Physical and Other concerns'] &&
		scores['Physical and Other concerns'] === scores['Craving and Urges']
	) {
		if (scores['Negative Affect'] === 5 || scores['Negative Affect'] === 4) {
			return { high: Object.keys(scores) as AASE12Subscale[], low: [] };
		} else if (scores['Negative Affect'] <= 3) {
			return { high: [], low: Object.keys(scores) as AASE12Subscale[] };
		}
	}

	// Find the highest and lowest scores
	let highScores: AASE12Subscale[] = [];
	let lowScores: AASE12Subscale[] = [];
	let maxScore = Math.max(...Object.values(scores));
	let minScore = Math.min(...Object.values(scores));

	Object.keys(scores).forEach((subscale) => {
		if (scores[subscale] === maxScore) {
			highScores.push(subscale as AASE12Subscale);
		}
		if (scores[subscale] === minScore) {
			lowScores.push(subscale as AASE12Subscale);
		}
	});

	return { high: highScores, low: lowScores };
}

export function createAASE12Session(aase_items: { id: number; value: number }[]): AASE12Session {
	const getSubscale = (id: number): AASE12Subscale => {
		switch (id) {
			case 2:
			case 5:
			case 12:
				return 'Social Positive';
			case 7:
			case 8:
			case 9:
				return 'Physical and Other concerns';
			case 4:
			case 6:
			case 11:
				return 'Craving and Urges';
			default:
				return 'Negative Affect';
		}
	};

	const items: AASE12Item[] = aase_items.map((item) => {
		return {
			id: item.id,
			value: item.value,
			subscale: getSubscale(item.id)
		};
	});

	// Generate a timestamp for the session
	const timestamp = new Date().toISOString();

	return {
		timestamp,
		items
	};
}

export async function addResult(session: AASE12Session, feedback: AASE12Feedback): Promise<number> {
	try {
		// Add the new friend!
		const id = await db.aaseAssessments.add({
			timestamp: new Date().toISOString(),
			rawData: session,
			feedback: feedback
		});

		console.log(`Successfully added. Got id ${id}`);
		return id;
	} catch (error) {
		console.log(`Failed to add for ${session.timestamp}: ${error}`);
		return -1;
	}
}

export async function getResults(id: number): Promise<AASE12Assessment[]> {
	try {
		const results = await db.aaseAssessments.where('id').equals(id).toArray();
		console.log(`Successfully retrieved ${results.length} results`);
		return results;
	} catch (error) {
		console.log(`Failed to retrieve results: ${error}`);
		return [];
	}
}
