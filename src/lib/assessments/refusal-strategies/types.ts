export interface RefusalStrategiesItem {
    id: number
    content: string
    rating: number
}

export interface RefusalStrategiesEvaluationItem {
    id: number
    content: string
    rating: number
}

export interface FiveStrategiesSession {
    timestamp: string
    items: RefusalStrategiesItem[]
    evaluation: RefusalStrategiesEvaluationItem[]
    selfHelpSolution: FiveStrategiesSelfHelpSolution
}

export interface FiveStrategiesSelfHelpSolution {
    content: string
}

export interface PageData {
    id: number
}
