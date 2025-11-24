const jwt = require('jsonwebtoken');
const Conducteur = require('../models/Conducteur');

const authConducteurMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Accès non autorisé, token manquant'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'votre_secret_jwt_mobile');
    const conducteur = await Conducteur.findById(decoded.id).select('-motDePasse');
    
    if (!conducteur) {
      return res.status(401).json({
        success: false,
        message: 'Token invalide'
      });
    }

    req.conducteur = conducteur;
    next();
  } catch (error) {
    console.error('Erreur middleware auth conducteur:', error);
    res.status(401).json({
      success: false,
      message: 'Token invalide'
    });
  }
};

module.exports = authConducteurMiddleware;