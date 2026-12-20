"use client";

import { useCallback, useState } from "react";

export function usePagination(initialPage = 1, initialLimit = 9) {
  const [page, setPage] = useState(initialPage);
  const [limit] = useState(initialLimit);

  const reset = useCallback(() => setPage(1), []);
  const nextPage = useCallback(() => setPage((p) => p + 1), []);
  const prevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);

  return { page, limit, setPage, reset, nextPage, prevPage };
}
