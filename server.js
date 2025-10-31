import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/generate', async (req, res) => {
  try {
    const themeRaw = (req.body?.theme ?? '').toString();
    const theme = themeRaw.trim().slice(0, 80);

    if (!theme) {
      return res.status(400).json({ error: 'Theme is required.' });
    }

    const response = await openai.responses.create({
      model: 'gpt-4o-mini',
      input:
        `Write one original motivational quote (max 22 words) about the theme: "${theme}". ` +
        'Do not include quotation marks or attribution. Return just the quote text.',
      temperature: 0.9
    });

    const quote = (response.output_text || '').trim();

    if (!quote) {
      return res.status(502).json({ error: 'No quote generated. Please try again.' });
    }

    return res.json({ quote });
  } catch (err) {
    const message = err?.message || 'Unexpected error';
    return res.status(500).json({ error: message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Motivational Quote Generator listening on http://localhost:${port}`);
});


