import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3005

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'hub-template' })
})

app.listen(PORT, () => {
  console.log(`Hub Template server running on http://localhost:${PORT}`)
})
