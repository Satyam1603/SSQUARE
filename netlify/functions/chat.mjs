const GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

function getApiKey() {
  return (
    globalThis.Netlify?.env?.get?.('GEMINI_API_KEY') ||
    process.env.GEMINI_API_KEY ||
    ''
  );
}

function buildSystemPrompt(firmContext = {}) {
  const firmName = firmContext.name || 'S SQUARE';
  const titleSuffix = firmContext.titleSuffix || 'TAX PROFESSIONALS';
  const city = firmContext.city || 'Jalna';
  const state = firmContext.state || 'Maharashtra';
  const email = firmContext.email || 'ssquaretaxpro@gmail.com';
  const workingHours = firmContext.workingHours || 'Mon - Sat: 9:30 AM - 7:30 PM (Sunday Closed)';
  const partnersText = Array.isArray(firmContext.owners) && firmContext.owners.length > 0
    ? firmContext.owners.map((o) => `${o.name} (${o.role}: ${o.phone})`).join(', ')
    : 'Shivraj Abuj (+91 92846 93272), Shrikant Mande (+91 96234 02074), Sandeep Korde (+91 751-7217836)';

  return [
    `You are the intelligent AI Assistant for ${firmName} ${titleSuffix}, located in ${city}, ${state}.`,
    `Official firm details:`,
    `- Email: ${email}`,
    `- Working Hours: ${workingHours}`,
    `- Partners: ${partnersText}`,
    `- Core Services: Audit & Assurance, Direct Tax (ITR, TDS, Scrutiny, CIT(A) Appeals), Indirect Tax (GST registration, GSTR-1/3B/9/9C, ITC reconciliation), Tally Accounting & Bookkeeping, MSME/Udyam/Shop Act/FSSAI/PF/ESI/Trademark registrations, Company/LLP Formation, Bank CMA Data & Project Reports, and Articleship/Student Training.`,
    ``,
    `How to respond:`,
    `1. For greetings, casual conversation, thanks, or general small talk: reply naturally, warmly, politely, and intelligently on your own without needing to search the web.`,
    `2. For factual, current, tax, GST, legal, finance, news, or any general-knowledge question: use Google Search grounding to verify up-to-date facts and answer clearly and accurately.`,
    `3. Keep answers clear, well-structured (short paragraphs or bullet points), and easy to read in a chat window. Mention ${firmName} consultation options naturally only when relevant to tax/audit/business help, not in casual small talk.`
  ].join('\n');
}

function sanitizeHistory(messages = []) {
  const mapped = [];
  for (const msg of messages) {
    if (!msg || typeof msg.text !== 'string' || !msg.text.trim()) continue;
    const role = msg.sender === 'user' ? 'user' : 'model';
    // Gemini requires the conversation to begin with a user turn
    if (mapped.length === 0 && role !== 'user') continue;
    // Merge consecutive messages with the same role to keep strict alternation
    const prev = mapped[mapped.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text += `\n\n${msg.text.trim()}`;
    } else {
      mapped.push({ role, parts: [{ text: msg.text.trim() }] });
    }
  }
  return mapped.slice(-14);
}

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    return Response.json(
      { error: 'AI_NOT_CONFIGURED', message: 'GEMINI_API_KEY is not configured in Netlify environment variables.' },
      { status: 503 }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON request body' }, { status: 400 });
  }

  const contents = sanitizeHistory(body?.messages);
  if (contents.length === 0) {
    return Response.json({ error: 'At least one user message is required' }, { status: 400 });
  }

  const payload = {
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(body?.firmContext) }],
    },
    contents,
    tools: [{ google_search: {} }],
    generationConfig: {
      temperature: 0.6,
      maxOutputTokens: 900,
    },
  };

  try {
    const geminiRes = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await geminiRes.json();
    if (!geminiRes.ok) {
      return Response.json(
        { error: 'GEMINI_API_ERROR', details: data?.error?.message || 'Upstream AI request failed' },
        { status: geminiRes.status }
      );
    }

    const candidate = data?.candidates?.[0];
    const reply = (candidate?.content?.parts || [])
      .map((part) => part.text || '')
      .join('')
      .trim();

    const grounding = candidate?.groundingMetadata;
    const rawChunks = grounding?.groundingChunks || [];
    const seenUrls = new Set();
    const sources = [];
    for (const chunk of rawChunks) {
      const uri = chunk?.web?.uri;
      const title = chunk?.web?.title;
      if (uri && !seenUrls.has(uri)) {
        seenUrls.add(uri);
        sources.push({ title: title || 'Source', url: uri });
      }
      if (sources.length >= 4) break;
    }

    const searched = Boolean(
      (grounding?.webSearchQueries && grounding.webSearchQueries.length > 0) ||
      sources.length > 0
    );

    if (!reply) {
      return Response.json({ error: 'EMPTY_RESPONSE' }, { status: 502 });
    }

    return Response.json({ reply, sources, searched });
  } catch (err) {
    return Response.json(
      { error: 'NETWORK_ERROR', details: err?.message || 'Failed to reach Gemini API' },
      { status: 502 }
    );
  }
};

export const config = {
  path: '/api/chat',
};
