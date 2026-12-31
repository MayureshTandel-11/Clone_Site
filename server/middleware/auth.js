const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const token = header.slice(7).trim();
  if (!token) {
    return res.status(401).json({ message: 'Invalid authorization token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'nijmr_dev_secret_key');
    req.admin = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Token expired or invalid' });
  }
}

module.exports = authMiddleware;
