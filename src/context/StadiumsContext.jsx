import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { deleteStadium, getErrorMessage, getStadiums } from '../api/stadiumsApi';

const StadiumsContext = createContext(null);

export function StadiumsProvider({ children }) {
  const [stadiums, setStadiums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStadiums = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setStadiums(await getStadiums());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStadiums();
  }, [loadStadiums]);

  const removeStadium = async (id) => {
    await deleteStadium(id);
    setStadiums((current) => current.filter((stadium) => stadium.id !== id));
  };

  return (
    <StadiumsContext.Provider
      value={{ stadiums, loading, error, reload: loadStadiums, removeStadium }}
    >
      {children}
    </StadiumsContext.Provider>
  );
}

export function useStadiums() {
  return useContext(StadiumsContext);
}
