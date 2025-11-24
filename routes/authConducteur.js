const express = require('express');
const jwt = require('jsonwebtoken');
const Conducteur = require('../models/Conducteur');
const router = express.Router();

// Login conducteur - comparaison brute sans cryptage
router.post('/login', async (req, res) => {
  try {
    const { nomUtilisateur, motDePasse } = req.body;

    // Validation des champs
    if (!nomUtilisateur || !motDePasse) {
      return res.status(400).json({
        success: false,
        message: 'Nom d\'utilisateur et mot de passe requis'
      });
    }

    // Recherche du conducteur
    const conducteur = await Conducteur.findOne({ nomUtilisateur });
    if (!conducteur) {
      return res.status(401).json({
        success: false,
        message: 'Nom d\'utilisateur ou mot de passe incorrect'
      });
    }

    // Comparaison BRUTE des mots de passe (sans cryptage)
    if (motDePasse !== conducteur.motDePasse) {
      return res.status(401).json({
        success: false,
        message: 'Nom d\'utilisateur ou mot de passe incorrect'
      });
    }

    // Création du token JWT
    const token = jwt.sign(
      { 
        id: conducteur._id,
        nomUtilisateur: conducteur.nomUtilisateur,
        role: conducteur.role 
      },
      process.env.JWT_SECRET || 'votre_secret_jwt_mobile',
      { expiresIn: '24h' }
    );

    // Réponse sans le mot de passe
    const conducteurSansMotDePasse = {
      _id: conducteur._id,
      matricule: conducteur.matricule,
      nom: conducteur.nom,
      prenom: conducteur.prenom,
      nomUtilisateur: conducteur.nomUtilisateur,
      role: conducteur.role,
      access: conducteur.access,
      createdAt: conducteur.createdAt,
      updatedAt: conducteur.updatedAt
    };

    res.json({
      success: true,
      message: 'Connexion réussie',
      token,
      conducteur: conducteurSansMotDePasse
    });

  } catch (error) {
    console.error('Erreur login conducteur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la connexion'
    });
  }
});

// Récupération du profil conducteur (protégé)
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token manquant'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'votre_secret_jwt_mobile');
    const conducteur = await Conducteur.findById(decoded.id).select('-motDePasse');
    
    if (!conducteur) {
      return res.status(404).json({
        success: false,
        message: 'Conducteur non trouvé'
      });
    }

    res.json({
      success: true,
      conducteur
    });

  } catch (error) {
    console.error('Erreur récupération profil:', error);
    res.status(401).json({
      success: false,
      message: 'Token invalide'
    });
  }
});

// Vérification token
router.post('/verify', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.json({
        valid: false,
        message: 'Token manquant'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'votre_secret_jwt_mobile');
    const conducteur = await Conducteur.findById(decoded.id).select('-motDePasse');
    
    if (!conducteur) {
      return res.json({
        valid: false,
        message: 'Conducteur non trouvé'
      });
    }

    res.json({
      valid: true,
      conducteur
    });

  } catch (error) {
    res.json({
      valid: false,
      message: 'Token invalide'
    });
  }
});

module.exports = router;