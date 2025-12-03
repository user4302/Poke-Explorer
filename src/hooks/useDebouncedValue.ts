import { useState, useEffect } from 'react';

/**
 * Custom React hook that returns a debounced version of the input value.
 * This is useful for delaying the update of a value until a specified time
 * has passed without the value changing. Commonly used for search inputs
 * to prevent excessive API calls or expensive calculations.
 * 
 * @template T - The type of the value being debounced
 * @param {T} value - The value that needs to be debounced
 * @param {number} [delay=500] - The delay in milliseconds before updating the debounced value
 * @returns {T} The debounced value that updates after the specified delay
 * 
 * @example
 * // Basic usage
 * const [searchTerm, setSearchTerm] = useState('');
 * const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);
 * 
 * // Using with useEffect to trigger a search when the debounced value changes
 * useEffect(() => {
 *   if (debouncedSearchTerm) {
 *     searchPokemon(debouncedSearchTerm);
 *   }
 * }, [debouncedSearchTerm]);
 */
export function useDebouncedValue<T>(value: T, delay = 500): T {
    // State to store the debounced value
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    // Update debounced value after the specified delay
    useEffect(() => {
        // Set up a timer to update the debounced value
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Clean up the timer if the value or delay changes before the timeout completes
        // This prevents the debounced value from updating if the value is changed within the delay period
        return () => {
            clearTimeout(timer);
        };
    }, [value, delay]); // Only re-run effect if value or delay changes

    return debouncedValue;
}