const mongoose = require('mongoose');

const entretienSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  categorie: {
    type: String,
    required: true
  },
  raison: {
    type: String,
    required: false
  },
  garage: {
    type: String,
    required: true
  },
  vehicule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicule',
    required: true
  },
  conducteur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Conducteur',
    required: true
  },
  cout: {
    type: Number,
    required: true
  },
  // kilométrage du véhicule au moment de l'entretien
  kilometreCompteur: { 
    type: Number, 
    required: true 
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Entretien', entretienSchema);