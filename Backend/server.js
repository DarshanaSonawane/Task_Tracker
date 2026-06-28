const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
const taskRoutes = require('./routes/taskRoutes')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000


console.log(process.env.MONGO_URI);

console.log("Connecting to MongoDB...");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:");
    console.error(err);
  });
app.get('/', (req, res) => {
  res.send('Task Tracker API is running')
})

app.use('/api/tasks', taskRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})