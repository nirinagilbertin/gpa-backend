const mongoose = require('mongoose');

const alerteSchema = new mongoose.Schema({
  vehicule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicule',
    required: true
  },
  message: {
    type: String,
    required: true
  },
  categorie: {
    type: String
  },
  lue: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Ajouter l'index TTL pour suppression automatique après 30 jours
alerteSchema.index({ "createdAt": 1 }, { expireAfterSeconds: 2592000 }); // 30 jours en secondes

module.exports = mongoose.model('Alerte', alerteSchema);
