const express = require('express');
const router = express.Router();
const { getAlertes, marquerLue } = require('../controllers/alerteController');

// GET : récupérer toutes les alertes
router.get('/', getAlertes);

// PATCH : marquer une alerte comme lue
router.patch('/:id/lue', marquerLue);

module.exports = router;
