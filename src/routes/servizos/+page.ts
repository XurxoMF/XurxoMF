import type { PageLoad } from "./$types";

import { publicServices } from "#lib/data/services.ts";
import { getPagination } from "#lib/site/pagination.ts";

export const load: PageLoad = ({ url }) => ({
	pagination: getPagination(url.searchParams.get("paxina"), publicServices.length)
});
