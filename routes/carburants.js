const express = require('express');
const router = express.Router();
const Carburant = require('../models/Carburant');

// GET tous les carburants avec populate
router.get('/', async (req, res) => {
  try {
    const carburants = await Carburant.find()
      .populate('vehicule')
      .populate('conducteur')
      .sort({ createdAt: -1 }); // dernier ajouté en premier
    res.json(carburants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// post un carburant par ID
// router.post('/', async (req, res) => {
//   try {
//     const carburant = new Carburant({
//       date: req.body.date,
//       litre: req.body.litre,
//       prixLitre: req.body.prixLitre,
//       station: req.body.station,
//       vehicule: req.body.vehicule,
//       conducteur: req.body.conducteur,
//       coutTotal: req.body.litre * req.body.prixLitre
//     });

//     const nouveauCarburant = await carburant.save();
//     await nouveauCarburant.populate(['vehicule', 'conducteur']);
//     res.status(201).json(nouveauCarburant);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// });


// POST — Ajouter un carburant
router.post('/', async (req, res) => {
  try {
    const { date, litre, coutTotal, station, vehicule, conducteur } = req.body;

    const carburant = new Carburant({
      date,
      litre,
      coutTotal,
      station,
      vehicule,
      conducteur,
      prixLitre: litre > 0 ? coutTotal / litre : 0
    });

    const nouveauCarburant = await carburant.save();
    await nouveauCarburant.populate(['vehicule', 'conducteur']);
    res.status(201).json(nouveauCarburant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT modifier un carburant
router.put('/:id', async (req, res) => {
  try {
    const { date, litre, coutTotal, station, vehicule, conducteur } = req.body;

    const data = {
      date,
      litre,
      coutTotal,
      station,
      vehicule,
      conducteur,
      prixLitre: litre > 0 ? coutTotal / litre : 0
    };

    const carburant = await Carburant.findByIdAndUpdate(req.params.id, data, { new: true })
      .populate(['vehicule', 'conducteur']);

    if (!carburant) return res.status(404).json({ message: 'Carburant non trouvé' });

    res.json(carburant);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE supprimer un carburant
router.delete('/:id', async (req, res) => {
  try {
    const carburant = await Carburant.findByIdAndDelete(req.params.id);
    if (!carburant) {
      return res.status(404).json({ message: 'Carburant non trouvé' });
    }
    res.json({ message: 'Carburant supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;