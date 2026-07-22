import { useEffect, useRef, useState } from "react";
//eslint-disable-next-line
const useDebounced = (value: any, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState("");
  //eslint-disable-next-line
  const timerRef = useRef<any>();

  useEffect(() => {
    timerRef.current = setTimeout(() => setDebouncedValue(value), delay);

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [value, delay]);

  return debouncedValue;
};
export default useDebounced;
