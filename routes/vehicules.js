const express = require('express');
const router = express.Router();
const Vehicule = require('../models/Vehicule');

// GET tous les véhicules
router.get('/', async (req, res) => {
  try {
    const vehicules = await Vehicule.find();
    res.json(vehicules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET un véhicule par ID
router.get('/:id', async (req, res) => {
  try {
    const vehicule = await Vehicule.findById(req.params.id);
    if (!vehicule) {
      return res.status(404).json({ message: 'Véhicule non trouvé' });
    }
    res.json(vehicule);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST créer un véhicule
router.post('/', async (req, res) => {
  const vehicule = new Vehicule({
    immatriculation: req.body.immatriculation,
    type: req.body.type,
    marque: req.body.marque,
    modele: req.body.modele,
    typeCarburant: req.body.typeCarburant,
    kilometreCompteur: req.body.kilometreCompteur
  });

  try {
    const nouveauVehicule = await vehicule.save();
    res.status(201).json(nouveauVehicule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT modifier un véhicule
router.put('/:id', async (req, res) => {
  try {
    const vehicule = await Vehicule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!vehicule) {
      return res.status(404).json({ message: 'Véhicule non trouvé' });
    }
    res.json(vehicule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un véhicule
router.delete('/:id', async (req, res) => {
  try {
    const vehicule = await Vehicule.findByIdAndDelete(req.params.id);
    if (!vehicule) {
      return res.status(404).json({ message: 'Véhicule non trouvé' });
    }
    res.json({ message: 'Véhicule supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;