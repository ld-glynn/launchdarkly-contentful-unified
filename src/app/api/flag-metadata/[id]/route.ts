import { NextRequest, NextResponse } from 'next/server'
import { createClient } from 'contentful'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // In Next.js 14+, params is a Promise that needs to be awaited
    const { id } = await params;
    
    if (!id) {
      return NextResponse.json({ error: 'Entry ID is required' }, { status: 400 });
    }

    // Validate environment variables
    const spaceId = process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;
    const accessToken = process.env.NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN;

    if (!spaceId || !accessToken) {
      console.error('Missing Contentful credentials:', { spaceId: !!spaceId, accessToken: !!accessToken });
      return NextResponse.json(
        { error: 'Contentful credentials not configured' },
        { status: 500 }
      );
    }

    // Initialize Contentful client
    const contentfulClient = createClient({
      space: spaceId,
      accessToken: accessToken,
    });

    // Fetch the actual entry from Contentful
    const entry = await contentfulClient.getEntry(id);
    
    // Extract flag configuration from the entry
    const contentMapping = entry.fields.contentMapping || [];
    const flagDetails: Record<string, string> = {};
    
    // Map variation indices to actual Contentful entry IDs
    // Ensure contentMapping is an array before iterating
    if (Array.isArray(contentMapping)) {
      contentMapping.forEach((content: any, index: number) => {
        if (content?.sys?.id) {
          flagDetails[String(index)] = content.sys.id;
        }
      });
    }
    
    const flagMetadata = {
      key: entry.fields.key || 'hero-variant',
      description: entry.fields.name || 'Controls content variation',
      variations: entry.fields.variations || [
        { name: 'Default', value: 'default' },
        { name: 'Premium', value: 'premium' },
        { name: 'Enterprise', value: 'enterprise' }
      ],
      flagDetails: flagDetails
    };

    return NextResponse.json(flagMetadata);

  } catch (error) {
    // Log the actual error for debugging
    console.error('Error fetching flag metadata:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorDetails = error instanceof Error ? error.stack : String(error);
    
    return NextResponse.json(
      {
        error: 'Failed to fetch flag metadata',
        message: errorMessage,
        details: process.env.NODE_ENV === 'development' ? errorDetails : undefined
      },
      { status: 500 }
    );
  }
}
