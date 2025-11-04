// ============================================================================
// 🎯 USE FLAG METADATA HOOK
// ============================================================================
// This hook fetches flag metadata from Contentful that was created by the
// LaunchDarkly-Contentful Marketplace App. The metadata contains:
// - Flag key: Used to look up the flag in LaunchDarkly
// - Variations: Array of possible flag values
// - FlagDetails: Mapping from variation indices to Contentful entry IDs
//
// This is the bridge between the Marketplace App's configuration and
// the runtime flag evaluation in LaunchDarkly.
// ============================================================================

import { useQuery } from '@tanstack/react-query';

export interface FlagMetadata {
  key: string;
  variations: Array<{ name: string; value: any }>;
  flagDetails: Record<string, string>;
  description?: string;
}

export function useFlagMetadata(flagEntryId: string) {
  const { data: meta, isLoading: loading, error } = useQuery<FlagMetadata>({
    queryKey: ['flag-metadata', flagEntryId],
    queryFn: async () => {
      if (!flagEntryId) {
        throw new Error('Flag entry ID is required');
      }
      
      // 🔗 INTEGRATION POINT: Fetch flag metadata from Contentful
      // This API endpoint retrieves the flag configuration that was set up
      // by the LaunchDarkly-Contentful Marketplace App
      const res = await fetch(`/api/flag-metadata/${flagEntryId}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch flag metadata: ${res.status} ${res.statusText}`);
      }
      return res.json();
    },
    enabled: !!flagEntryId,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  return { 
    meta: meta || null, 
    loading, 
    error: error ? (error instanceof Error ? error.message : 'Failed to fetch flag metadata') : null 
  };
}
