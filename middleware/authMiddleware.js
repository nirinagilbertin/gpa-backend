const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
  }

  const token = authHeader.split(' ')[1]; // Format: "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: 'Token manquant.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded; // ici on récupères { id, username, role }
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token invalide ou expiré.' });
  }
};

// const jwt = require('jsonwebtoken');

// module.exports = (req, res, next) => {
//   const token = req.headers['authorization']?.split(' ')[1];
//   if (!token) return res.status(401).json({ message: 'Accès refusé. Token manquant.' });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
//     req.user = decoded;
//     next();
//   } catch (error) {
//     res.status(403).json({ message: 'Token invalide ou expiré' });
//   }
// };
