const express = require('express')
const OpenAI = require('openai')
const { getPrompt } = require('../prompts')

const router = express.Router()

router.post('/', async (req, res) => {
  const { userStory, industry = 'banking', panel } = req.body

  if (!userStory || !panel) {
    return res.status(400).json({ error: 'userStory and panel are required' })
  }

  let systemPrompt
  try {
    systemPrompt = getPrompt(panel, industry)
  } catch (err) {
    return res.status(400).json({ error: err.message })
  }

  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.flushHeaders()

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  try {
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o',
      stream: true,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `User Story:\n${userStory}` },
      ],
    })

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content
      if (text) {
        res.write(`data: ${JSON.stringify({ chunk: text })}\n\n`)
      }
    }

    res.write('data: [DONE]\n\n')
    res.end()
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`)
    res.end()
  }
})

module.exports = router
