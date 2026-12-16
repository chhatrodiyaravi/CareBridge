import mongoose from 'mongoose'

export async function connectToDatabase() {
  const { MONGODB_URI } = process.env

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is required to start the API server.')
  }

  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB.')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    throw error
  }
}
