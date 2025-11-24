const Alerte = require('../models/alerte');

// ✅ Récupérer toutes les alertes
exports.getAlertes = async (req, res) => {
  try {
    const alertes = await Alerte.find()
      .populate('vehicule', 'immatriculation marque modele')
      .sort({ createdAt: -1 });
    res.json(alertes);
  } catch (error) {
    console.error('Erreur récupération alertes :', error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// ✅ Marquer une alerte comme lue
exports.marquerLue = async (req, res) => {
  try {
    const alerte = await Alerte.findById(req.params.id);
    if (!alerte) return res.status(404).json({ message: 'Alerte non trouvée.' });

    alerte.lue = true;
    await alerte.save();
    res.json({ message: 'Alerte marquée comme lue.' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};
