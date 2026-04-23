import { AppError } from '../errors/AppError.js'

export function errorHandler(err, _req, res, _next) {
  const isKnown = err instanceof AppError
  const status = isKnown ? err.statusCode : 500

  res.status(status).json({
    ok: false,
    error: {
      message: err.message || 'Internal server error',
      details: isKnown ? err.details : null,
      status,
    },
  })
}
