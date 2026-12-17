import { useCallback, useEffect, useState } from 'react';
import { appConfig } from '@/config/appConfig';

type PageSize = (typeof appConfig.pagination.allowedPageSizes)[number];

type Options = {
  pageSize?: PageSize;
  debounceMs?: number;
};

/**
 * Offset paging plus debounced search. The applied query and the page reset
 * commit together, so a search never fires a request for the old query.
 */
export function useListPagination({
  pageSize = appConfig.pagination.defaultPageSize,
  debounceMs = 300,
}: Options = {}) {
  /** Live input value. */
  const [query, setQuery] = useState('');
  const [request, setRequest] = useState({ query: '', page: 0 });

  useEffect(() => {
    const next = query.trim();
    const apply = () =>
      setRequest(prev => (prev.query === next ? prev : { query: next, page: 0 }));
    if (!next) {
      apply();
      return;
    }
    const timer = setTimeout(apply, debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  const nextPage = useCallback(
    () => setRequest(prev => ({ ...prev, page: prev.page + 1 })),
    [],
  );
  const reset = useCallback(
    () => setRequest(prev => (prev.page === 0 ? prev : { ...prev, page: 0 })),
    [],
  );

  return {
    query,
    setQuery,
    appliedQuery: request.query,
    pageSize,
    skip: request.page * pageSize,
    nextPage,
    reset,
  };
}
