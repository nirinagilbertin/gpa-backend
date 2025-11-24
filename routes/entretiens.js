const express = require('express');
const router = express.Router();
const Entretien = require('../models/Entretien');

// GET tous les entretiens avec populate
router.get('/', async (req, res) => {
  try {
    const entretiens = await Entretien.find()
      .populate('vehicule')
      .populate('conducteur')
      .sort({ createdAt: -1 }); // dernier ajouté en premier
    res.json(entretiens);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET un entretien par ID
router.get('/:id', async (req, res) => {
  try {
    const entretien = await Entretien.findById(req.params.id)
      .populate('vehicule')
      .populate('conducteur');
    if (!entretien) {
      return res.status(404).json({ message: 'Entretien non trouvé' });
    }
    res.json(entretien);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST créer un entretien
router.post('/', async (req, res) => {
  const { date, categorie, raison, garage, vehicule, conducteur, cout, kilometreCompteur } = req.body;

  const entretien = new Entretien({
    date,
    categorie,
    raison,
    garage,
    vehicule,
    conducteur,
    cout,
    kilometreCompteur
  });

  try {
    const nouvelEntretien = await entretien.save();
    const entretienPopule = await Entretien.findById(nouvelEntretien._id)
      .populate('vehicule')
      .populate('conducteur');
    res.status(201).json(entretienPopule);
  } catch (err) {
    res.status(400).json({ message: err.message });
    console.error('Erreur lors de la création entretien :', err);
  }
});

// PUT modifier un entretien
router.put('/:id', async (req, res) => {
  try {
    const entretien = await Entretien.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('vehicule').populate('conducteur');

    if (!entretien) {
      return res.status(404).json({ message: 'Entretien non trouvé' });
    }
    res.json(entretien);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un entretien
router.delete('/:id', async (req, res) => {
  try {
    const entretien = await Entretien.findByIdAndDelete(req.params.id);
    if (!entretien) {
      return res.status(404).json({ message: 'Entretien non trouvé' });
    }
    res.json({ message: 'Entretien supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;