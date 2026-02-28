
import { useState } from "react";

export function useLocalStrorage(key, initialValue) {

    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);

            if (item) {
                return JSON.parse(item);
            } else {
                return initialValue;
            }

        } catch (error) {
            console.error("Error reading localStorage key", error);
            return initialValue;
        }
    });

    const setValue = (value) => {
        try {
            setStoredValue(value);
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Error setting localStorage key", error);
        }
    }

    return [storedValue, setValue];

}