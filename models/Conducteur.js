const mongoose = require('mongoose');

const conducteurSchema = new mongoose.Schema({
  matricule: {
    type: String,
    required: true,
    unique: true
  },
  nom: {
    type: String,
    required: true
  },
  prenom: {
    type: String,
    required: true
  },
  nomUtilisateur: {
    type: String,
    required: true,
    unique: true
  },
  motDePasse: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['chauffeur', 'coursier', 'superviseur'],
    default: 'chauffeur'
  },
  access: {
  type: String,
  enum: ['simple', 'total'],
  default: 'simple'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Conducteur', conducteurSchema);