import mongoose from 'mongoose'
import { connectToDatabase } from '../config/db.js'

export async function getHealth(_req, res) {
  try {
    await connectToDatabase()
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Database connection is unavailable.',
      data: {
        status: 'error',
        database: 'disconnected',
      },
    })
  }

  const databaseConnected = mongoose.connection.readyState === 1

  return res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    message: databaseConnected
      ? 'Service is healthy.'
      : 'Database connection is unavailable.',
    data: {
      status: databaseConnected ? 'ok' : 'error',
      database: databaseConnected ? 'connected' : 'disconnected',
    },
  })
}
