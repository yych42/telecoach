import type {
    AASE12Feedback,
    AASE12Item,
    AASE12Scores,
    AASE12Session,
    AASE12Subscale
} from './types'
import type { AASE12Assessment } from '$lib/utils/database-types'
import { ClientSideDatabase } from '$lib/utils/database'

const db = ClientSideDatabase.getInstance()

// The function to run AASE analysis
export function runAASEAnalysis(session: AASE12Session): AASE12Feedback {
    const scores: AASE12Scores = {
        'Negative Affect': 0,
        'Social Positive': 0,
        'Physical and Other concerns': 0,
        'Craving and Urges': 0
    }
    const count: AASE12Scores = {
        'Negative Affect': 0,
        'Social Positive': 0,
        'Physical and Other concerns': 0,
        'Craving and Urges': 0
    }

    // Calculate the total scores for each subscale
    session.items.forEach((item) => {
        scores[item.subscale] += item.value
        count[item.subscale]++
    })

    let key: keyof AASE12Scores

    // Calculate the average scores
    for (key in scores) scores[key] = scores[key] / count[key]

    // Check the criteria
    if (
        scores['Negative Affect'] === scores['Social Positive']
        && scores['Social Positive'] === scores['Physical and Other concerns']
        && scores['Physical and Other concerns'] === scores['Craving and Urges']
    ) {
        if (scores['Negative Affect'] === 5 || scores['Negative Affect'] === 4)
            return { high: Object.keys(scores) as AASE12Subscale[], low: [] }
        else if (scores['Negative Affect'] <= 3)
            return { high: [], low: Object.keys(scores) as AASE12Subscale[] }
    }

    // Find the highest and lowest scores
    const highScores: AASE12Subscale[] = []
    const lowScores: AASE12Subscale[] = []
    const maxScore = Math.max(...Object.values(scores))
    const minScore = Math.min(...Object.values(scores))

    Object.keys(scores).forEach((subscale) => {
        if (scores[subscale] === maxScore)
            highScores.push(subscale as AASE12Subscale)

        if (scores[subscale] === minScore)
            lowScores.push(subscale as AASE12Subscale)
    })

    return { high: highScores, low: lowScores }
}

export function createAASE12Session(
    aase_items: Array<{ id: number, value: number }>
): AASE12Session {
    const getSubscale = (id: number): AASE12Subscale => {
        switch (id) {
            case 2:
            case 5:
            case 12:
                return 'Social Positive'
            case 7:
            case 8:
            case 9:
                return 'Physical and Other concerns'
            case 4:
            case 6:
            case 11:
                return 'Craving and Urges'
            default:
                return 'Negative Affect'
        }
    }

    const items: AASE12Item[] = aase_items.map((item) => {
        return {
            id: item.id,
            value: item.value,
            subscale: getSubscale(item.id)
        }
    })

    // Generate a timestamp for the session
    const timestamp = new Date().toISOString()

    return {
        timestamp,
        items
    }
}

export async function addResult(
    session: AASE12Session,
    feedback: AASE12Feedback
): Promise<number> {
    try {
        const id = await db.create('aaseAssessments', {
            timestamp: new Date().toISOString(),
            rawData: session,
            feedback
        })

        return id
    } catch (error) {
        return -1
    }
}

export async function getResults(id: number): Promise<AASE12Assessment> {
    return (await db.read('aaseAssessments', id))[0] as AASE12Assessment
}
