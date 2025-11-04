// ============================================================================
// 🚀 USE LAUNCHDARKLY CONTENTFUL HOOK - UNIFIED INTEGRATION
// ============================================================================
// This hook encapsulates the complete LaunchDarkly-Contentful integration flow
// in a single, easy-to-understand interface.
//
// INTEGRATION FLOW:
// 1. Fetch flag metadata from Contentful (created by Marketplace App)
// 2. Get real-time variation from LaunchDarkly
// 3. Map variation to Contentful entry ID
// 4. Fetch content for the variation
//
// This simplifies the integration for demonstration and explanation purposes.
// ============================================================================

import { useMemo } from "react";
import { useFlagMetadata } from "./useFlagMetadata";
import { useLDVariation } from "./useLDVariation";
import { useContentfulEntry } from "./useContentfulEntry";
import type { ContentfulEntry } from "./useContentfulEntry";
import type { FlagMetadata } from "./useFlagMetadata";

export interface UseLaunchDarklyContentfulResult {
  // Content
  entry: ContentfulEntry | null;
  
  // Metadata
  flagMetadata: FlagMetadata | null;
  activeVariation: string | boolean | null;
  entryId: string | undefined;
  
  // State
  loading: boolean;
  error: string | null;
  
  // Individual loading states (for debugging)
  metaLoading: boolean;
  ldLoading: boolean;
  entryLoading: boolean;
}

export interface UseLaunchDarklyContentfulOptions {
  flagEntryId: string;
  user: {
    key: string;
    name?: string;
    email?: string;
  };
}

/**
 * Unified hook for LaunchDarkly-Contentful integration
 * 
 * @example
 * ```tsx
 * const { entry, loading, error } = useLaunchDarklyContentful({
 *   flagEntryId: "1EAyuhDfPD78IKTyQ3XI1S",
 *   user: { key: "demo-user" }
 * });
 * 
 * if (loading) return <Loading />;
 * if (error) return <Error message={error} />;
 * if (entry) return <DynamicContent entry={entry} />;
 * ```
 */
export function useLaunchDarklyContentful({
  flagEntryId,
  user,
}: UseLaunchDarklyContentfulOptions): UseLaunchDarklyContentfulResult {
  // ============================================================================
  // STEP 1: FETCH FLAG METADATA FROM CONTENTFUL
  // ============================================================================
  // The Marketplace App stores flag configuration in Contentful
  // This includes: flag key, variations, and mapping to content entries
  const { meta, loading: metaLoading, error: metaError } = useFlagMetadata(flagEntryId);

  // ============================================================================
  // STEP 2: GET REAL-TIME VARIATION FROM LAUNCHDARKLY
  // ============================================================================
  // Connect to LaunchDarkly using the flag key from Contentful metadata
  // Get the current variation for this user (updates in real-time)
  const flagKey = useMemo(() => meta?.key, [meta?.key]);
  const { variation: activeVariation, loading: ldLoading, error: ldError } = useLDVariation(
    flagKey || "",
    user
  );

  // ============================================================================
  // STEP 3: MAP VARIATION TO CONTENTFUL ENTRY ID
  // ============================================================================
  // Core integration logic: Map the LaunchDarkly variation to a Contentful entry
  // The mapping was created by the LaunchDarkly-Contentful Marketplace App
  const variationIndex = useMemo(() => {
    if (activeVariation === true || activeVariation === "true") {
      return 0; // True → first Contentful entry
    } else if (activeVariation === false || activeVariation === "false") {
      return 1; // False → second Contentful entry
    } else if (activeVariation !== null && activeVariation !== undefined) {
      // Try to find matching variation in metadata
      const matchingIndex = meta?.variations?.findIndex(
        (v) => String(v.value) === String(activeVariation)
      );
      return matchingIndex !== undefined && matchingIndex >= 0 ? matchingIndex : 0;
    }
    return -1;
  }, [activeVariation, meta?.variations]);

  const entryId = useMemo(() => {
    return variationIndex >= 0 ? meta?.flagDetails?.[String(variationIndex)] : undefined;
  }, [variationIndex, meta?.flagDetails]);

  // ============================================================================
  // STEP 4: FETCH CONTENT FOR THIS VARIATION
  // ============================================================================
  // Retrieve the actual content from Contentful based on the entry ID
  // that corresponds to the current flag variation
  const { entry, loading: entryLoading, error: entryError } = useContentfulEntry(entryId);

  // ============================================================================
  // COMPUTE FINAL STATE
  // ============================================================================
  const loading = metaLoading || ldLoading || entryLoading;
  const error = metaError || ldError || entryError;

  return {
    entry,
    flagMetadata: meta,
    activeVariation,
    entryId,
    loading,
    error,
    metaLoading,
    ldLoading,
    entryLoading,
  };
}
