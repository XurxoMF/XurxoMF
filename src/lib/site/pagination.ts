const ITEMS_PER_PAGE = 9;

export function getPagination(value: string | null, total: number) {
	const requestedPage = value && /^\d+$/.test(value) ? Number(value) : 1;
	const lastPage = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
	const page = Math.min(Math.max(1, requestedPage), lastPage);
	const start = (page - 1) * ITEMS_PER_PAGE;
	const end = Math.min(start + ITEMS_PER_PAGE, total);

	return { page, lastPage, perPage: ITEMS_PER_PAGE, total, start, end };
}
