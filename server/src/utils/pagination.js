/**
 * Parses optional `page` and `limit` query parameters.
 * Returns null if pagination is not requested, preserving legacy full-list responses.
 */
export const parsePagination = (query, defaultLimit = 10, maxLimit = 100) => {
  if (query.page === undefined && query.limit === undefined) {
    return null;
  }

  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    maxLimit,
    Math.max(1, Number.parseInt(query.limit, 10) || defaultLimit)
  );
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

export const buildPaginationMeta = (page, limit, total) => ({
  page,
  limit,
  total,
  totalPages: Math.max(1, Math.ceil(total / limit)),
});
