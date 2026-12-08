import { createContext, useContext } from 'react';

export const HolidayContext = createContext<boolean>(true);

export const useHolidayMode = () => useContext(HolidayContext);
