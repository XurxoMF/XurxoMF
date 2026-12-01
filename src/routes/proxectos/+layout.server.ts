import { error } from "@sveltejs/kit";

import type { LayoutServerLoad } from "./$types";

import { projects } from "#lib/data/projects.ts";

export const load: LayoutServerLoad = ({ route }) => {
	if (projects.some((project) => project.hidden && project.href === route.id)) {
		error(404);
	}
};
