const axios = require('axios');
const env = require('../config/env');
const AppError = require('../utils/AppError');

const buildPrompt = ({ title, currentDescription, technologies }) => {
  const techList = Array.isArray(technologies) && technologies.length > 0
    ? technologies.join(', ')
    : 'Not specified';

  return [
    'You are a technical writer helping a developer improve a portfolio project description.',
    'STRICT RULES:',
    '- Do NOT invent technologies, frameworks, metrics, statistics, or features not present in the input.',
    '- Keep the description concise (2-4 sentences), clear, and professional.',
    '- Return ONLY the improved description text without quotes or markdown.',
    '',
    `Project Title: ${title}`,
    `Technologies: ${techList}`,
    `Current Description: ${currentDescription || 'No description provided.'}`,
  ].join('\n');
};

const generateImprovedDescription = async ({ title, currentDescription, technologies }) => {
  if (!env.aiApiKey) {
    throw new AppError('AI_API_KEY is not configured', 503, 'AI_NOT_CONFIGURED');
  }

  const prompt = buildPrompt({ title, currentDescription, technologies });
  const provider = (env.aiProvider || 'openai').toLowerCase();

  try {
    if (provider === 'openai') {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: env.aiModel || 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.4,
          max_tokens: 250,
        },
        {
          headers: {
            Authorization: `Bearer ${env.aiApiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 15000,
        }
      );

      const text = response.data?.choices?.[0]?.message?.content?.trim();
      if (!text) {
        throw new Error('Empty response from OpenAI');
      }
      return text;
    }

    if (provider === 'gemini') {
      const model = env.aiModel || 'gemini-3.5-flash-lite';
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.aiApiKey}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 250 },
        },
        { timeout: 15000 }
      );

      const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!text) {
        throw new Error('Empty response from Gemini');
      }
      return text;
    }

    throw new AppError(`Unsupported AI provider: ${provider}`, 400, 'UNSUPPORTED_AI_PROVIDER');
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError(
      err.response?.data?.error?.message || err.message || 'AI generation failed',
      502,
      'AI_PROVIDER_ERROR'
    );
  }
};

module.exports = { generateImprovedDescription };
