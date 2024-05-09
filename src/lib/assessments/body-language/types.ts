export interface BodyLanguageItem {
    id: number
    value: number
}

export interface BodyLanguageSelfHelpSolution {
    id: number
    value: string
}

export interface BodyLanguageSession {
    timestamp: string
    items: BodyLanguageItem[]
    selfHelpSolution: BodyLanguageSelfHelpSolution
}

export interface PageData {
    id: number
}
