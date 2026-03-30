import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Also check in body for backward compatibility (some requests send in body)
  if (!token && req.body && req.body.token) {
    token = req.body.token;
  }

  // If no token found, continue (some routes don't need auth)
  if (!token) {
    return next(); // Pass control to next middleware/route
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Not authorized to access this route' });
  }
};

export const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Please login first' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'User role not authorized' });
    }

    next();
  };
};
