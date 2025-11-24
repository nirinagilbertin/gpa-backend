const mongoose = require('mongoose');

const vehiculeSchema = new mongoose.Schema({
  immatriculation: {
    type: String,
    required: true,
    unique: true
  },
  type: [{
    type: String,
    required: true
  }],
  marque: {
    type: String,
    required: true
  },
  modele: {
    type: String,
    required: true
  },
  typeCarburant: {
    type: String,
    required: true
  },
  kilometreCompteur: {
    type: Number,
    required: true,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vehicule', vehiculeSchema);