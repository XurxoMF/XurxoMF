import type { PageLoad } from "./$types";

import { publicProjects } from "#lib/data/projects.ts";
import { getPagination } from "#lib/site/pagination.ts";

export const load: PageLoad = ({ url }) => ({
	pagination: getPagination(url.searchParams.get("paxina"), publicProjects.length)
});
