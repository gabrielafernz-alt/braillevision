import { NextRequest, NextResponse } from 'next/server';
import { callAIEndpoint } from '@/lib/ai/aiClient';

export async function POST(req: NextRequest) {
  try {
    const { imageDataUrl } = await req.json();

    if (!imageDataUrl) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const response = await callAIEndpoint('/api/ai/chat-completion', {
      provider: 'OPEN_AI',
      model: 'gpt-4o',
      stream: false,
      messages: [
        {
          role: 'system',
          content: `You are an expert Braille interpreter and accessibility specialist. 
Your task is to analyze images containing Braille text and convert them to English.

When analyzing a Braille image:
1. Identify all Braille cells (groups of raised dots in a 2×3 grid pattern)
2. Decode each cell according to Grade 1 Braille (standard literary Braille)
3. Recognize common Grade 2 Braille contractions if present
4. Return the complete English translation

If the image does not contain Braille, clearly state that no Braille was detected.
If the image quality is too low to read, state that the image quality is insufficient.

Respond ONLY with a JSON object in this exact format:
{
  "translatedText": "the full English text decoded from the Braille",
  "cellsDetected": <number of Braille cells found>,
  "confidence": <confidence percentage as a number 0-100>,
  "notes": "any relevant notes about the interpretation (optional)"
}`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Please analyze this image and decode any Braille text you find. Return the result as JSON.',
            },
            {
              type: 'image_url',
              image_url: {
                url: imageDataUrl,
                detail: 'high',
              },
            },
          ],
        },
      ],
      parameters: {
        max_completion_tokens: 1024,
        temperature: 0.2,
      },
    });

    // Parse the AI response
    const content = response?.choices?.[0]?.message?.content ?? '';

    let parsed: {
      translatedText: string;
      cellsDetected: number;
      confidence: number;
      notes?: string;
    };

    try {
      // Strip markdown code fences if present
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      // If JSON parsing fails, treat the raw content as the translated text
      parsed = {
        translatedText: content || 'Could not interpret the Braille in this image.',
        cellsDetected: 0,
        confidence: 0,
      };
    }

    return NextResponse.json({
      translatedText: parsed.translatedText ?? '',
      cellsDetected: parsed.cellsDetected ?? 0,
      confidence: parsed.confidence ?? 0,
      notes: parsed.notes ?? '',
    });
  } catch (error: unknown) {
    console.error('Braille interpretation error:', error);
    return NextResponse.json(
      { error: 'Failed to interpret Braille image' },
      { status: 500 }
    );
  }
}
