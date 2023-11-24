import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const { id } = params;
	if (id) {
		return { id: parseInt(id) };
	}

	throw error(404, 'Not found');
}
