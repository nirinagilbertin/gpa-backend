const mongoose = require('mongoose');

const entretienProgrammeSchema = new mongoose.Schema({
  vehicule: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vehicule',
    required: true
  },
  categorie: {
    type: String,
    required: true
  },
  typeCondition: {
    type: String,
    enum: ['date', 'kilometrage'],
    required: true
  },
  datePrevue: {
    type: Date
  },
  seuilKilometrage: {
    type: Number
  },
  statut: {
    type: String,
    enum: ['en_attente', 'alerte_envoyee', 'terminee'],
    default: 'en_attente'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('EntretienProgramme', entretienProgrammeSchema);
