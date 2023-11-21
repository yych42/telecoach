export type RefusalStrategiesItem = {
	id: number;
	content: string;
	rating: number;
};

export type RefusalStrategiesEvaluationItem = {
	id: number;
	content: string;
	rating: number;
};

export type FiveStrategiesSession = {
	timestamp: string;
	items: RefusalStrategiesItem[];
	evaluation: RefusalStrategiesEvaluationItem[];
	selfHelpSolution: FiveStrategiesSelfHelpSolution;
};

export type FiveStrategiesSelfHelpSolution = {
	content: string;
};

export type PageData = { id: number };
