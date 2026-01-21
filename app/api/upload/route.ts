import { NextRequest, NextResponse } from 'next/server';
import { processAndUpsertDocument } from '@/lib/embeddings';

export async function POST(request: NextRequest) {
  try {
    const { text, title, section } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required and must be a string' },
        { status: 400 }
      );
    }

    if (text.length < 10) {
      return NextResponse.json(
        { error: 'Text is too short (minimum 10 characters)' },
        { status: 400 }
      );
    }

    const result = await processAndUpsertDocument(text, {
      title: title || 'Untitled Document',
      section: section || 'main',
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to process document' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Document uploaded successfully',
      chunks: result.chunks,
    });
  } catch (error: any) {
    console.error('Upload API error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
