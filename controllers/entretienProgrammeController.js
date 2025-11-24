const EntretienProgramme = require('../models/EntretienProgramme');
const Vehicule = require('../models/Vehicule');

// ✅ Créer un entretien programmé
exports.creerEntretienProgramme = async (req, res) => {
  try {
    const { vehiculeId, categorie, typeCondition, datePrevue, seuilKilometrage } = req.body;

    if (!vehiculeId || !categorie || !typeCondition) {
      return res.status(400).json({ message: 'Champs requis manquants.' });
    }

    const vehicule = await Vehicule.findById(vehiculeId);
    if (!vehicule) {
      return res.status(404).json({ message: 'Véhicule introuvable.' });
    }

    const entretien = new EntretienProgramme({
      vehicule: vehiculeId,
      categorie,
      typeCondition,
      datePrevue: typeCondition === 'date' ? datePrevue : null,
      seuilKilometrage: typeCondition === 'kilometrage' ? seuilKilometrage : null
    });

    await entretien.save();
    res.status(201).json(entretien);
  } catch (error) {
    console.error('Erreur création entretien programmé :', error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ✅ Récupérer tous les entretiens programmés
exports.getEntretiensProgrammes = async (req, res) => {
  try {
    const entretiens = await EntretienProgramme.find()
      .populate('vehicule', 'immatriculation marque modele kilometreCompteur')
      .sort({ createdAt: -1 });
    res.json(entretiens);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ✅ Supprimer un entretien programmé
exports.supprimerEntretienProgramme = async (req, res) => {
  try {
    const entretien = await EntretienProgramme.findByIdAndDelete(req.params.id);
    if (!entretien) {
      return res.status(404).json({ message: 'Entretien non trouvé.' });
    }
    res.json({ message: 'Entretien supprimé avec succès.' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ✅ Marquer un entretien comme terminé
exports.marquerTermine = async (req, res) => {
  try {
    const entretien = await EntretienProgramme.findById(req.params.id);
    if (!entretien) {
      return res.status(404).json({ message: 'Entretien non trouvé.' });
    }
    entretien.statut = 'terminee';
    await entretien.save();
    res.json({ message: 'Entretien marqué comme terminé.' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};
