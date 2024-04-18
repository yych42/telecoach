export type AASE12Subscale =
	| 'Negative Affect'
	| 'Social Positive'
	| 'Physical and Other concerns'
	| 'Craving and Urges';

export type AASE12Item = {
	id: number;
	value: number;
	subscale: AASE12Subscale;
};

export type AASE12Session = {
	timestamp: string;
	items: AASE12Item[];
};

export type AASE12Feedback = {
	/**
	 * Array of subscales that the user is most confident in not having a problem with.
	 */
	high: AASE12Subscale[];

	/**
	 * Array of subscales that the user is least confident in not having a problem with.
	 */
	low: AASE12Subscale[];
};

export type AASE12Scores = {
	'Negative Affect': number;
	'Social Positive': number;
	'Physical and Other concerns': number;
	'Craving and Urges': number;
	[key: string]: number;
};

export type PageData = { id: number };
