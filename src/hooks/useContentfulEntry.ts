// ============================================================================
// 📄 USE CONTENTFUL ENTRY HOOK
// ============================================================================
// This hook fetches content entries from Contentful based on the entry ID
// that corresponds to the current flag variation. It's the final step in
// the integration flow where we get the actual content to display.
//
// The entry ID comes from the flag metadata mapping, and this hook
// retrieves the specific content for that variation.
// ============================================================================

import { useQuery } from '@tanstack/react-query';

export interface ContentfulEntry {
  sys: {
    id: string;
    contentType: {
      sys: {
        id: string;
      };
    };
    createdAt: string;
    updatedAt: string;
  };
  fields: {
    headline?: string;
    bodyText?: any;
    ctaText?: string;
    image?: {
      fields: {
        file: {
          url: string;
        };
      };
    };
    [key: string]: any;
  };
}

export function useContentfulEntry(entryId: string | undefined) {
  const { data: entry, isLoading: loading, error } = useQuery<ContentfulEntry>({
    queryKey: ['contentful-entry', entryId],
    queryFn: async () => {
      if (!entryId) {
        throw new Error('Entry ID is required');
      }

      // 🔗 INTEGRATION POINT: Fetch content entry from Contentful
      // This API endpoint retrieves the specific content entry that
      // corresponds to the current flag variation
      const res = await fetch(`/api/content/${entryId}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch content entry: ${res.status} ${res.statusText}`);
      }
      return res.json();
    },
    enabled: !!entryId,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });

  return { 
    entry: entry || null, 
    loading, 
    error: error ? (error instanceof Error ? error.message : 'Failed to fetch content entry') : null 
  };
}
