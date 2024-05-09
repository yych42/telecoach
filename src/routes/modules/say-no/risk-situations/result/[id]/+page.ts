import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'

export const load: PageLoad = ({ params }) => {
    const { id } = params
    if (id) return { id: Number.parseInt(id) }

    error(404, 'Not found')
}
