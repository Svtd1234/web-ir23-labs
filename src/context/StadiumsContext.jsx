import { createContext, useContext, useState } from 'react';
import { stadiums as initialStadiums } from '../data/stadiums';

const StadiumsContext = createContext(null);

export function StadiumsProvider({ children }) {
  const [stadiums, setStadiums] = useState(initialStadiums);

  const removeStadium = (id) => {
    setStadiums((current) => current.filter((stadium) => stadium.id !== id));
  };

  return (
    <StadiumsContext.Provider value={{ stadiums, removeStadium }}>
      {children}
    </StadiumsContext.Provider>
  );
}

export function useStadiums() {
  return useContext(StadiumsContext);
}
