import { useState, useEffect } from "react";

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => { //Parte il timeout di 500ms,se non digitiamo più(scade il tempo) settiamo il nuovo valore
      setDebouncedValue(value);
    }, delay);

    //Altrimenti Cancella il timeout se value cambia prima che scada il delay
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
