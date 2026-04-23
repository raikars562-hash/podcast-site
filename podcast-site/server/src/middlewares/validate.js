import { badRequest } from '../errors/AppError.js'

export const validate = (schema, source = 'body') => (req, _res, next) => {
  const result = schema.safeParse(req[source])
  if (!result.success) {
    return next(
      badRequest('Validation failed', result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }))),
    )
  }

  req[source] = result.data
  return next()
}
