import mongoose from 'mongoose'

let connectionPromise

mongoose.connection.on('disconnected', () => {
  connectionPromise = undefined
})

export async function connectToDatabase() {
  const { MONGODB_URI } = process.env

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is required to start the API server.')
  }

  if (mongoose.connection.readyState === 1) {
    return
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGODB_URI)
      .then(() => {
        console.log('Connected to MongoDB.')
      })
      .catch((error) => {
        connectionPromise = undefined
        console.error('MongoDB connection failed:', error.message)
        throw error
      })
  }

  await connectionPromise
}
