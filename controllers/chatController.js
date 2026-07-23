// server/controllers/ChatControllers.js
import fetch from 'node-fetch';

export const chatWithOllama = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Set headers for streaming response (SSE)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
        messages: [{ role: 'user', content: message }],
        stream: true,
        max_tokens: 500,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      console.error('Groq API error:', errorText);
      return res.status(502).json({ error: 'Failed to get response from Groq' });
    }

    const body = groqResponse.body;
    if (!body || typeof body[Symbol.asyncIterator] !== 'function') {
      return res.status(502).json({ error: 'No stream available from Groq' });
    }

    const decoder = new TextDecoder();
    let buffer = '';

    try {
      for await (const chunk of body) {
        buffer += decoder.decode(chunk, { stream: true });
        const parts = buffer.split('\n');
        buffer = parts.pop() || '';

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith('data:')) continue;

          const dataStr = line.replace(/^data:\s*/, '').trim();
          if (dataStr === '[DONE]') continue;

          try {
            const payload = JSON.parse(dataStr);
            const deltaContent = payload.choices?.[0]?.delta?.content || '';

            if (deltaContent) {
              res.write(`data: ${JSON.stringify({ response: deltaContent })}\n\n`);
            }
          } catch (error) {
            console.error('Error parsing Groq stream', error);
          }
        }
      }

      if (buffer.trim()) {
        const line = buffer.trim();
        if (line.startsWith('data:')) {
          const dataStr = line.replace(/^data:\s*/, '').trim();
          if (dataStr !== '[DONE]') {
            try {
              const payload = JSON.parse(dataStr);
              const deltaContent = payload.choices?.[0]?.delta?.content || '';
              if (deltaContent) {
                res.write(`data: ${JSON.stringify({ response: deltaContent })}\n\n`);
              }
            } catch (error) {
              console.error('Error parsing final Groq stream chunk', error);
            }
          }
        }
      }

      res.write('event: end\ndata: [DONE]\n\n');
      res.end();
    } catch (error) {
      console.error('Groq stream error:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Stream error from Groq' });
      } else {
        res.end();
      }
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
};
