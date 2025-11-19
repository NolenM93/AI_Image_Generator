const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config({ path: '../.env' });

const app = express();
const PORT = 3000;

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Proxy endpoint for Meshy AI text-to-3D generation
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.MESHY_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    console.log('Creating 3D task for prompt:', prompt);

    // Step 1: Create a text-to-3D task
    const createResponse = await axios.post(
      'https://api.meshy.ai/v2/text-to-3d',
      {
        mode: 'preview',
        prompt: prompt,
        art_style: 'realistic',
        negative_prompt: 'low quality, low resolution, low poly, ugly'
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const taskId = createResponse.data.result;
    console.log('Task created with ID:', taskId);

    // Step 2: Poll for the result (check status every 5 seconds)
    let attempts = 0;
    const maxAttempts = 60; // 5 minutes max
    
    const checkStatus = async () => {
      try {
        const statusResponse = await axios.get(
          `https://api.meshy.ai/v2/text-to-3d/${taskId}`,
          {
            headers: {
              'Authorization': `Bearer ${apiKey}`,
            },
          }
        );

        console.log('Task status:', statusResponse.data.status);

        if (statusResponse.data.status === 'SUCCEEDED') {
          // Return the thumbnail/preview image
          const imageUrl = statusResponse.data.thumbnail_url || statusResponse.data.model_urls?.glb;
          console.log('3D model generated successfully, returning thumbnail');
          return res.json({ imageUrl });
        } else if (statusResponse.data.status === 'FAILED') {
          return res.status(500).json({ error: 'Generation failed' });
        } else if (attempts >= maxAttempts) {
          return res.status(408).json({ error: 'Generation timeout - please try again' });
        } else {
          // Still processing, check again in 5 seconds
          attempts++;
          setTimeout(checkStatus, 5000);
        }
      } catch (error) {
        console.error('Error checking status:', error.message);
        return res.status(500).json({ error: 'Failed to check generation status' });
      }
    };

    // Start checking status after 10 seconds
    setTimeout(checkStatus, 10000);

  } catch (error) {
    console.error('Error generating 3D model:', error.response?.data || error.message);
    res.status(500).json({ 
      error: error.response?.data?.error || error.message || 'Failed to generate 3D model' 
    });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Proxy server running on http://0.0.0.0:${PORT}`);
});
