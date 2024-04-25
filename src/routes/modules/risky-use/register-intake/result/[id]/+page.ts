import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const { id } = params;
	if (id) {
		return { id: parseInt(id) };
	}

	error(404, 'Not found');
}
