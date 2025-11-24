const express = require('express');
const router = express.Router();
const Trajet = require('../models/Trajet');

// GET tous les trajets avec populate
router.get('/', async (req, res) => {
  try {
    const trajets = await Trajet.find()
      .populate('vehicule')
      .populate('conducteur')
      .sort({ createdAt: -1 }); // dernier ajouté en premier
    res.json(trajets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET un trajet par ID
router.get('/:id', async (req, res) => {
  try {
    const trajet = await Trajet.findById(req.params.id)
      .populate('vehicule')
      .populate('conducteur');
    if (!trajet) {
      return res.status(404).json({ message: 'Trajet non trouvé' });
    }
    res.json(trajet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST créer un trajet
router.post('/', async (req, res) => {
  const trajet = new Trajet({
    motif: req.body.motif,
    date: req.body.date,
    heure: req.body.heure,
    kmDepart: req.body.kmDepart,
    kmArriver: req.body.kmArriver,
    status: req.body.status,
    vehicule: req.body.vehicule,
    conducteur: req.body.conducteur
  });

  try {
    const nouveauTrajet = await trajet.save();
    await nouveauTrajet.populate(['vehicule', 'conducteur']);
    res.status(201).json(nouveauTrajet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT modifier un trajet
router.put('/:id', async (req, res) => {
  try {
    const trajet = await Trajet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate(['vehicule', 'conducteur']);
    
    if (!trajet) {
      return res.status(404).json({ message: 'Trajet non trouvé' });
    }
    res.json(trajet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un trajet
router.delete('/:id', async (req, res) => {
  try {
    const trajet = await Trajet.findByIdAndDelete(req.params.id);
    if (!trajet) {
      return res.status(404).json({ message: 'Trajet non trouvé' });
    }
    res.json({ message: 'Trajet supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;