/**
 * useDebounce — Delays updating a value until after a specified delay.
 * Useful for text/number inputs to avoid filtering on every keystroke.
 */
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay = 300): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}
