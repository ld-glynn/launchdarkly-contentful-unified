// ============================================================================
// 📦 CONTENTFUL CLIENT CONFIGURATION
// ============================================================================
// This file configures the Contentful client for fetching content entries.
// It handles both published and preview content, and provides type-safe
// interfaces for the content structure.
//
// The client is used by the API routes to fetch content from Contentful
// based on the flag variations.
// ============================================================================

import { createClient, type Asset } from 'contentful';

// Environment validation
const spaceId = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;
const accessToken = process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN;
const previewToken = process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN;

if ((!spaceId || !accessToken) && process.env.NODE_ENV === 'development') {
  console.error(
    'Missing Contentful environment variables. Please add to your .env file:\n' +
    '- NEXT_PUBLIC_CONTENTFUL_SPACE_ID\n' +
    '- NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN\n' +
    '- NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN (optional, for preview mode)'
  );
}

// Contentful client for published content
export const contentfulClient = createClient({
  space: spaceId || 'MISSING_SPACE_ID',
  accessToken: accessToken || 'MISSING_ACCESS_TOKEN',
});

// Contentful client for preview content
export const contentfulPreviewClient = previewToken ? createClient({
  space: spaceId || 'MISSING_SPACE_ID',
  accessToken: previewToken,
  host: 'preview.contentful.com',
}) : null;

// Type definitions for your Contentful content model
export interface HeroBannerEntry {
  headline: string;
  bodyText?: any;
  ctaText?: string;
  image?: Asset;
}

export interface FeatureEntry {
  name: string;
  description: string;
  icon?: string;
  tier?: 'standard' | 'premium' | 'enterprise';
}

export interface PromoEntry {
  title: string;
  description: string;
  discount?: number;
  validUntil?: string;
}

// Generic content entry type
export interface ContentfulEntry<T = any> {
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
  fields: T;
}

// Flag-to-content mapping interface
export interface FlagMapping {
  flagKey: string;
  description?: string;
  contentMapping: {
    [key: string]: string; // variation name/index -> entry ID
  };
}

// Configuration for content fetching
export interface ContentfulConfig {
  usePreview?: boolean;
  locale?: string;
}

// Get a single entry by ID
export const getEntry = async <T = any>(
  entryId: string, 
  config: ContentfulConfig = {}
): Promise<ContentfulEntry<T> | null> => {
  try {
    const client = config.usePreview && contentfulPreviewClient 
      ? contentfulPreviewClient 
      : contentfulClient;
    
    const entry = await client.getEntry(entryId, {
      locale: config.locale || 'en-US'
    });
    
    return entry as unknown as ContentfulEntry<T>;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Error fetching entry ${entryId}:`, error);
    }
    return null;
  }
};

// Get multiple entries by content type
export const getEntries = async <T = any>(
  contentType: string,
  config: ContentfulConfig = {}
): Promise<ContentfulEntry<T>[]> => {
  try {
    const client = config.usePreview && contentfulPreviewClient 
      ? contentfulPreviewClient 
      : contentfulClient;
    
    const response = await client.getEntries({
      content_type: contentType,
      locale: config.locale || 'en-US'
    });
    
    return response.items as unknown as ContentfulEntry<T>[];
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Error fetching entries for ${contentType}:`, error);
    }
    return [];
  }
};

// Get flag mappings from Contentful (stored as content type)
export const getFlagMapping = async (
  flagKey: string,
  config: ContentfulConfig = {}
): Promise<FlagMapping | null> => {
  try {
    const client = config.usePreview && contentfulPreviewClient 
      ? contentfulPreviewClient 
      : contentfulClient;
    
    const response = await client.getEntries({
      content_type: 'flagMapping', // Adjust this to your content type ID
      'fields.flagKey': flagKey,
      limit: 1,
      locale: config.locale || 'en-US'
    });
    
    if (response.items.length === 0) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(`No flag mapping found for ${flagKey}`);
      }
      return null;
    }
    
    const fields = response.items[0].fields as any;
    let mapping: FlagMapping = {
      flagKey: fields.flagKey,
      description: fields.description,
      contentMapping: fields.contentMapping
    };

    // Normalize Reference Array (Array<{ sys: { id } }>) into simple index->id mapping
    if (Array.isArray(mapping.contentMapping)) {
      const normalized: Record<string, string> = {};
      (mapping.contentMapping as any[]).forEach((reference, index) => {
        const maybeId = reference && reference.sys && reference.sys.id;
        if (maybeId) {
          normalized[index.toString()] = maybeId;
        }
      });
      mapping = {
        flagKey: fields.flagKey,
        description: fields.description,
        contentMapping: normalized
      };
    }

    return mapping;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`Error fetching flag mapping for ${flagKey}:`, error);
    }
    return null;
  }
};

// Main helper function to resolve content for a flag evaluation
export const resolveContentForFlag = async (
  flagKey: string,
  flagValue: any,
  config: ContentfulConfig = {}
): Promise<{
  entry: ContentfulEntry | null;
  entryId: string | null;
  mapping: FlagMapping | null;
}> => {
  // Get the flag mapping configuration
  const mapping = await getFlagMapping(flagKey, config);
  
  if (!mapping) {
    return { entry: null, entryId: null, mapping: null };
  }
  
  // Determine which content to fetch based on flag value
  let entryId: string | null = null;
  
  // Try different strategies to map flag value to content
  if (typeof flagValue === 'boolean') {
    entryId = flagValue ? mapping.contentMapping['true'] : mapping.contentMapping['false'];
  } else if (typeof flagValue === 'string') {
    entryId = mapping.contentMapping[flagValue];
  } else if (typeof flagValue === 'number') {
    entryId = mapping.contentMapping[flagValue.toString()];
  }
  
  // Fallback to default if no specific mapping found
  if (!entryId) {
    entryId = mapping.contentMapping['default'] || mapping.contentMapping['0'];
  }
  
  if (!entryId) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`No content mapping found for flag ${flagKey} with value ${flagValue}`);
    }
    return { entry: null, entryId: null, mapping };
  }
  
  // Fetch the actual content entry
  const entry = await getEntry(entryId, config);
  
  return { entry, entryId, mapping };
};

// Export commonly used content types for type safety
export type { Asset } from 'contentful';
