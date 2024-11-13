import type { PageServerLoad } from './$types'
import { POSTGRES_URL } from '$env/static/private'

export const load: PageServerLoad = () => {
    if (!POSTGRES_URL) {
        return {
            envExists: false
        }
    }

    return {
        envExists: true
    }
}
