
import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);

      return item !== null ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading LocalStorage:", error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue((currentValue) => {
        const valueToStore =
          typeof value === "function" ? value(currentValue) : value;

        window.localStorage.setItem(key, JSON.stringify(valueToStore));

        return valueToStore;
      });
    } catch (error) {
      console.error("Error saving to LocalStorage:", error);
    }
  };

  return [storedValue, setValue];
}
