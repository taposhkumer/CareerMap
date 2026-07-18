// server/controllers/ChatControllers.js
import fetch from 'node-fetch';

export const chatWithOllama = async (req, res) => {
  try {
    const { message } = req.body;

    // Set headers for streaming response (SSE)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'llama3.2:3b',
        prompt: message,
        stream: true, // streaming enabled
      }),
    });

    response.body.on('data', chunk => {
      // Send chunk to client
      res.write(`data: ${chunk.toString()}\n\n`);
    });

    response.body.on('end', () => {
      res.write('event: end\ndata: [DONE]\n\n');
      res.end();
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
};
