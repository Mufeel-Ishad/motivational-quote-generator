import OpenAI from 'openai';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const themeRaw = String(body?.theme ?? '');
    const theme = themeRaw.trim().slice(0, 80);
    if (!theme) {
      return Response.json({ error: 'Theme is required.' }, { status: 400 });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const resp = await openai.responses.create({
      model: 'gpt-4o-mini',
      input:
        `Write one original motivational quote (max 22 words) about the theme: "${theme}". ` +
        'Do not include quotation marks or attribution. Return just the quote text.',
      temperature: 0.9,
    });
    const quote = (resp.output_text || '').trim();
    if (!quote) {
      return Response.json({ error: 'No quote generated. Please try again.' }, { status: 502 });
    }
    return Response.json({ quote });
  } catch (err: any) {
    const message = err?.message || 'Unexpected error';
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  return Response.json({ error: 'Method not allowed' }, { status: 405 });
}


