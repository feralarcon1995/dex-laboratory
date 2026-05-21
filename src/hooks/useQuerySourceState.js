import { useEffect, useRef, useState } from 'react';

export const useQuerySourceState = ({ hasData, isFetching, resetKey }) => {
  const fetchedThisSessionRef = useRef(false);
  const lastResetKeyRef = useRef(resetKey);
  const [sourceState, setSourceState] = useState(hasData ? 'cached' : 'loading');

  useEffect(() => {
    if (lastResetKeyRef.current !== resetKey) {
      lastResetKeyRef.current = resetKey;
      fetchedThisSessionRef.current = false;
      setSourceState(hasData ? 'cached' : 'loading');
    }
  }, [hasData, resetKey]);

  useEffect(() => {
    if (isFetching) {
      fetchedThisSessionRef.current = true;
      setSourceState(hasData ? 'refreshing' : 'loading');
      return;
    }

    if (!hasData) {
      setSourceState('loading');
      return;
    }

    setSourceState(fetchedThisSessionRef.current ? 'fresh' : 'cached');
  }, [hasData, isFetching]);

  return sourceState;
};

export default useQuerySourceState;