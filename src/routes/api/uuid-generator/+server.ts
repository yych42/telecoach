import { isUUIDInUse } from '$lib/remote-db';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
    const id = await runValidator(crypto.randomUUID());

	return new Response(String(id));
};

async function runValidator(id: string) {
    if (await isUUIDInUse(id)) {
        return runValidator(crypto.randomUUID());
    } else {
        return id;
    }
}