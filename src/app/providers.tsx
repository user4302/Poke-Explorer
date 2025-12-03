'use client';

/**
 * @fileoverview Providers component that wraps the application with necessary context providers.
 * This file sets up the React Query client and provider for data fetching and state management.
 * 
 * The Providers component should be used at the root of the application to ensure all child
 * components have access to the React Query client and other context providers.
 */

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

/**
 * The QueryClient instance that will be used throughout the application.
 * It's configured with default options that apply to all queries:
 * - staleTime: 1 minute - How long data remains fresh before becoming stale
 * - refetchOnWindowFocus: false - Prevents automatic refetching when the window regains focus
 */
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 60 * 1000, // 1 minute
            refetchOnWindowFocus: false,
        },
    },
});

/**
 * Providers component that wraps the application with the QueryClientProvider.
 * This makes the React Query client available to all components in the app.
 * 
 * @param {Object} props - The component props
 * @param {ReactNode} props.children - Child components that will have access to the providers
 * @returns {JSX.Element} The provider-wrapped children
 * 
 * @example
 * // Usage in _app.tsx or layout.tsx:
 * <Providers>
 *   <App />
 * </Providers>
 */
export function Providers({ children }: { children: ReactNode }) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}
