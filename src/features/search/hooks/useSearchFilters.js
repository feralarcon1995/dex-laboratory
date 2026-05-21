import { useSearchParams } from 'react-router-dom';
import { useCallback, useMemo } from 'react';

export const useSearchFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = useMemo(() => searchParams.get('q') || '', [searchParams]);

  const types = useMemo(() => {
    const t = searchParams.get('types');
    return t ? t.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const generation = useMemo(() => searchParams.get('generation') || '', [searchParams]);

  const setSearch = useCallback((val) => {
    setSearchParams((prev) => {
      if (val) {
        prev.set('q', val);
      } else {
        prev.delete('q');
      }
      return prev;
    }, { replace: true });
  }, [setSearchParams]);

  const setTypes = useCallback((val) => {
    setSearchParams((prev) => {
      if (val && val.length > 0) {
        prev.set('types', val.join(','));
      } else {
        prev.delete('types');
      }
      return prev;
    }, { replace: true });
  }, [setSearchParams]);

  const setGeneration = useCallback((val) => {
    setSearchParams((prev) => {
      if (val) {
        prev.set('generation', val.toString());
      } else {
        prev.delete('generation');
      }
      return prev;
    }, { replace: true });
  }, [setSearchParams]);

  const clearFilters = useCallback(() => {
    setSearchParams((prev) => {
      prev.delete('q');
      prev.delete('types');
      prev.delete('generation');
      return prev;
    }, { replace: true });
  }, [setSearchParams]);

  const hasActiveFilters = useMemo(() => {
    return !!search || types.length > 0 || !!generation;
  }, [search, types, generation]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (search) count += 1;
    if (types.length > 0) count += types.length;
    if (generation) count += 1;
    return count;
  }, [search, types, generation]);

  return {
    search,
    types,
    generation,
    setSearch,
    setTypes,
    setGeneration,
    clearFilters,
    hasActiveFilters,
    activeFilterCount
  };
};

export default useSearchFilters;
