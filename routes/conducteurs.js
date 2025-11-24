const express = require('express');
const router = express.Router();
const Conducteur = require('../models/Conducteur');

// GET tous les conducteurs
router.get('/', async (req, res) => {
  try {
    const conducteurs = await Conducteur.find();
    res.json(conducteurs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET un conducteur par ID
router.get('/:id', async (req, res) => {
  try {
    const conducteur = await Conducteur.findById(req.params.id);
    if (!conducteur) {
      return res.status(404).json({ message: 'Conducteur non trouvé' });
    }
    res.json(conducteur);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST créer un conducteur
router.post('/', async (req, res) => {
  const conducteur = new Conducteur({
    matricule: req.body.matricule,
    nom: req.body.nom,
    prenom: req.body.prenom,
    nomUtilisateur: req.body.nomUtilisateur,
    motDePasse: req.body.motDePasse,
    role: req.body.role,
    access: req.body.access
  });

  try {
    const nouveauConducteur = await conducteur.save();
    res.status(201).json(nouveauConducteur);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT modifier un conducteur
router.put('/:id', async (req, res) => {
  try {
    const conducteur = await Conducteur.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!conducteur) {
      return res.status(404).json({ message: 'Conducteur non trouvé' });
    }
    res.json(conducteur);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un conducteur
router.delete('/:id', async (req, res) => {
  try {
    const conducteur = await Conducteur.findByIdAndDelete(req.params.id);
    if (!conducteur) {
      return res.status(404).json({ message: 'Conducteur non trouvé' });
    }
    res.json({ message: 'Conducteur supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;