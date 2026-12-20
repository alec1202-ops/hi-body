import Anthropic from '@anthropic-ai/sdk';

export interface WorkoutReading {
  durationMinutes: number | null;
  distanceKm: number | null;
  notes: string;
}

const nullableNumber = { anyOf: [{ type: 'number' }, { type: 'null' }] };

const SCHEMA = {
  type: 'object',
  properties: { durationMinutes: nullableNumber, distanceKm: nullableNumber, notes: { type: 'string' } },
  required: ['durationMinutes', 'distanceKm', 'notes'],
  additionalProperties: false,
};

export async function readWorkoutImage(
  data: string,
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif',
): Promise<WorkoutReading | null> {
  const client = new Anthropic();
  const params = {
    model: 'claude-opus-5-5',
    max_tokens: 4000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low' as const, format: { type: 'json_schema' as const, schema: SCHEMA } },
    messages: [{
      role: 'user' as const,
      content: [
        { type: 'image' as const, source: { type: 'base64' as const, media_type: mediaType, data } },
        {
          type: 'text' as const,
          text: '這是運動器材儀表板、運動手錶或健身 App 的照片。讀出運動時間（換算成分鐘）與距離（換算成公里）；看不到或不確定的填 null，不要猜。notes 用繁體中文簡短列出其他看得到的數據（如卡路里、心率、配速）。',
        },
      ],
    }],
  };
  const response = await client.beta.messages.create(params);
  if (response.stop_reason !== 'end_turn') return null;
  const text = response.content.find((b) => b.type === 'text');
  return text ? (JSON.parse(text.text) as WorkoutReading) : null;
}
