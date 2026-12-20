import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { readWorkoutImage } from '@/lib/analyzeWorkout';

const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'] as const;

export async function POST(req: NextRequest) {
  // /api is not covered by the login middleware, and every call costs money
  const token = req.headers.get('authorization')?.replace(/^Bearer /, '');
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data } = token ? await supabase.auth.getUser(token) : { data: { user: null } };
  if (!data.user) return NextResponse.json({ error: '請先登入' }, { status: 401 });

  try {
    const { imageBase64, mimeType } = await req.json();
    const mediaType = MEDIA_TYPES.find((t) => t === mimeType);
    if (!imageBase64 || !mediaType) return NextResponse.json({ error: '照片格式不支援' }, { status: 400 });

    const result = await readWorkoutImage(imageBase64, mediaType);
    if (!result) return NextResponse.json({ error: '讀不出這張照片' }, { status: 502 });
    return NextResponse.json({ result });
  } catch (err) {
    console.error('[analyze-exercise]', err);
    return NextResponse.json({ error: 'AI 分析失敗' }, { status: 500 });
  }
}
