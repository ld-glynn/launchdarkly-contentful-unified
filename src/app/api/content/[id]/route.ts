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

    // Fetch the actual content entry from Contentful
    const entry = await contentfulClient.getEntry(id);
    
    return NextResponse.json(entry);

  } catch (error) {
    // Log the actual error for debugging
    console.error('Error fetching content entry:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    return NextResponse.json(
      {
        error: 'Failed to fetch content',
        message: errorMessage,
        details: process.env.NODE_ENV === 'development' && error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
