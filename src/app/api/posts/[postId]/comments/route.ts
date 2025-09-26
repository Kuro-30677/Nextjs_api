import { NextRequest, NextResponse } from 'next/server';

const commentsData: Record<string, Array<{ id: number; text: string }>> = {
  1: [{ id: 1, text: 'Comment 1 for post 1' }],
  8: [{ id: 2, text: 'Comment 1 for post 8' }],
  10: [{ id: 3, text: 'Comment 1 for post 10' }],
  79: [{ id: 4, text: 'Comment 1 for post 79' }],
};

export async function GET(
  request: NextRequest,
  { params }: { params: { postId: string } }
) {
  const { postId } = params;
  const comments = commentsData[postId] || [];
  return NextResponse.json(comments);
}
