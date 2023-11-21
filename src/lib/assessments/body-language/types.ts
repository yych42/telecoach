export type BodyLanguageItem = {
	id: number;
	value: number;
};

export type BodyLanguageSelfHelpSolution = {
	id: number;
	value: string;
};

export type BodyLanguageSession = {
	timestamp: string;
	items: BodyLanguageItem[];
	selfHelpSolution: BodyLanguageSelfHelpSolution;
};

export type PageData = { id: number };
