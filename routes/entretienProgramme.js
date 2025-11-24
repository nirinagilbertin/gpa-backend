const express = require('express');
const router = express.Router();
const {
  creerEntretienProgramme,
  getEntretiensProgrammes,
  supprimerEntretienProgramme,
  marquerTermine
} = require('../controllers/entretienProgrammeController');

// POST : créer un entretien programmé
router.post('/', creerEntretienProgramme);

// GET : récupérer tous les entretiens programmés
router.get('/', getEntretiensProgrammes);

// DELETE : supprimer un entretien
router.delete('/:id', supprimerEntretienProgramme);

// PATCH : marquer un entretien comme terminé
router.patch('/:id/termine', marquerTermine);

module.exports = router;
