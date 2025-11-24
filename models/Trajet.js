const mongoose = require('mongoose');

const trajetSchema = new mongoose.Schema({
  motif: [{
    type: String,
    required: true
  }],
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  heure: {
    type: String,
    required: true
  },
  kmDepart: {
    type: Number,
    required: true
  },
  kmArriver: {
    type: Number,
    required: false
  },
  distanceParcourue: {
    type: Number,
    required: false
  },
  status: {
    type: String,
    required: true,
    enum: ['en cours', 'terminé'],
    default: 'en cours'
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
  }
}, {
  timestamps: true
});

trajetSchema.pre('save', function(next) {
  if (this.kmArriver) {
    this.distanceParcourue = this.kmArriver - this.kmDepart;
  }
  next();
});

module.exports = mongoose.model('Trajet', trajetSchema);