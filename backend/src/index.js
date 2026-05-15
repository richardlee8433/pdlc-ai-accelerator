require('dotenv').config()
const express = require('express')
const cors = require('cors')
const generateRoute = require('./routes/generate')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())

app.use(express.json())

app.get('/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/generate', generateRoute)

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
