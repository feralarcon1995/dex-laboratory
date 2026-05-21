import { useCallback, useEffect, useState } from 'react';

export const useInfiniteScroll = ({
  onLoadMore,
  hasMore,
  isLoading,
  threshold = 0,
  rootMargin = '400px 0px'
}) => {
  const [sentinelNode, setSentinelNode] = useState(null);
  const [isInView, setIsInView] = useState(false);

  const sentinelRef = useCallback((node) => {
    setSentinelNode(node);
  }, []);

  useEffect(() => {
    if (!sentinelNode) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsInView(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(sentinelNode);

    return () => {
      observer.disconnect();
    };
  }, [sentinelNode, threshold, rootMargin]);

  useEffect(() => {
    if (isInView && hasMore && !isLoading) {
      onLoadMore();
    }
  }, [isInView, hasMore, isLoading, onLoadMore]);

  return sentinelRef;
};

export default useInfiniteScroll;
