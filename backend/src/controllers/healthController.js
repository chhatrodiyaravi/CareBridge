import mongoose from 'mongoose'

export function getHealth(_req, res) {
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
