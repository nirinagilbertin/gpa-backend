const mongoose = require('mongoose');

const carburantSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  litre: {
    type: Number,
    required: true
  },
  prixLitre: {
    type: Number,
    required: true
  },
  station: {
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
  coutTotal: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

// Calcul automatique du prix par litre avant sauvegarde
carburantSchema.pre('save', function (next) {
  if (this.litre > 0) {
    this.prixLitre = this.coutTotal / this.litre;
  } else {
    this.prixLitre = 0;
  }
  next();
});

module.exports = mongoose.model('Carburant', carburantSchema);