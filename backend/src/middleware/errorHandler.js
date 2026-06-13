const errorHandler = (err, req, res, next) => {
  console.error('================ ERROR ================')
  console.error(err)
  console.error('======================================')

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode

  res.status(statusCode).json({
    message: err.message || 'Server error',
    stack: err.stack
  })
}

module.exports = errorHandler