const form = document.getElementById('quote-form');
const themeInput = document.getElementById('theme');
const generateBtn = document.getElementById('generate');
const statusEl = document.getElementById('status');
const result = document.getElementById('result');
const quoteEl = document.getElementById('quote');
const anotherBtn = document.getElementById('another');
const copyBtn = document.getElementById('copy');

function setBusy(busy, message = '') {
  generateBtn.disabled = busy;
  statusEl.textContent = message;
}

async function generate(theme) {
  setBusy(true, 'Generating...');
  result.hidden = true;
  quoteEl.textContent = '';
  try {
    const res = await fetch('/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ theme })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || 'Failed to generate quote');
    quoteEl.textContent = data.quote;
    result.hidden = false;
    statusEl.textContent = '';
  } catch (err) {
    statusEl.textContent = err.message || 'Something went wrong';
  } finally {
    generateBtn.disabled = false;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const theme = themeInput.value.trim();
  if (!theme) {
    statusEl.textContent = 'Please enter a theme.';
    return;
  }
  generate(theme);
});

anotherBtn.addEventListener('click', () => {
  const theme = themeInput.value.trim();
  if (theme) generate(theme);
});

copyBtn.addEventListener('click', async () => {
  const text = quoteEl.textContent.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = 'Copied to clipboard!';
    setTimeout(() => (statusEl.textContent = ''), 1200);
  } catch (_) {
    statusEl.textContent = 'Copy failed';
  }
});


