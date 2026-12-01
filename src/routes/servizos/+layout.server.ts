import { error } from "@sveltejs/kit";

import type { LayoutServerLoad } from "./$types";

import { services } from "#lib/data/services.ts";

export const load: LayoutServerLoad = ({ route }) => {
	if (services.some((service) => service.hidden && service.href === route.id)) {
		error(404);
	}
};
