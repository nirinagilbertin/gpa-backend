const EntretienProgramme = require('../models/EntretienProgramme');
const Entretien = require('../models/Entretien');
const Vehicule = require('../models/Vehicule');
const Alerte = require('../models/alerte');

async function checkAlertes() {
  try {
    const entretiensProgramme = await EntretienProgramme.find({ statut: 'en_attente' }).populate('vehicule');

    if (!entretiensProgramme.length) {
      console.log('Aucun entretien programmé en attente.');
      return;
    }

    const maintenant = new Date();

    for (const ep of entretiensProgramme) {
      let alerteNecessaire = false;
      let message = '';

      // Vérification Date
      if (ep.typeCondition === 'date' && ep.datePrevue && ep.datePrevue <= maintenant) {
        alerteNecessaire = true;
        message = `L'entretien "${ep.categorie}" du véhicule ${ep.vehicule.immatriculation} est arrivé à échéance (prévu le ${ep.datePrevue.toLocaleDateString()}).`;
      }

      // Vérification Kilométrage - CORRIGÉ
      else if (ep.typeCondition === 'kilometrage' && ep.seuilKilometrage != null) {
        
        // Vérifier que le véhicule a un kilométrage actuel valide
        const kmActuel = ep.vehicule.kilometreCompteur;
        
        // DEBUG: Ajouter plus de logs pour comprendre le problème
        console.log(`DEBUG - Véhicule ${ep.vehicule.immatriculation}:`);
        console.log(`  - kmActuel: ${kmActuel} (type: ${typeof kmActuel})`);
        console.log(`  - seuilKilometrage: ${ep.seuilKilometrage} (type: ${typeof ep.seuilKilometrage})`);
        
        if (kmActuel == null || isNaN(kmActuel)) {
          console.log(`  ❌ Kilométrage actuel invalide pour le véhicule ${ep.vehicule.immatriculation}`);
          continue;
        }

        // Trouver le dernier entretien réel
        const dernierEntretien = await Entretien.findOne({
          vehicule: ep.vehicule._id,
          categorie: ep.categorie
        }).sort({ date: -1 });

        let kmReference = 0;
        
        if (dernierEntretien && dernierEntretien.kilometreCompteur != null && !isNaN(dernierEntretien.kilometreCompteur)) {
          kmReference = dernierEntretien.kilometreCompteur;
          console.log(`  ✅ Référence: dernier entretien (${kmReference} km)`);
        } else {
          // Si pas d'entretien précédent, utiliser le kilométrage d'achat ou 0
          kmReference = ep.vehicule.kilometreAchat || 0;
          console.log(`  ✅ Référence: kilométrage d'achat ou 0 (${kmReference} km)`);
        }

        const delta = kmActuel - kmReference;
        
        console.log(`EP(${ep._id}) vehicule ${ep.vehicule.immatriculation}`);
        console.log(`  kmActuel=${kmActuel} kmRef=${kmReference} delta=${delta} seuil=${ep.seuilKilometrage}`);
        console.log(`  Condition: delta (${delta}) >= seuil (${ep.seuilKilometrage}) ? ${delta >= ep.seuilKilometrage}`);

        // Vérifier si le delta dépasse le seuil
        if (delta >= ep.seuilKilometrage) {
          alerteNecessaire = true;
          message = `Le véhicule ${ep.vehicule.immatriculation} a parcouru ${delta} km depuis le dernier entretien "${ep.categorie}" (seuil : ${ep.seuilKilometrage} km).`;
          console.log(`  🚨 ALERTE DÉCLENCHÉE!`);
        } else {
          console.log(`  ✅ Pas encore d'alerte (reste ${ep.seuilKilometrage - delta} km)`);
        }
      }

      // Création de l'alerte
      if (alerteNecessaire) {
        const exist = await Alerte.findOne({
          vehicule: ep.vehicule._id,
          categorie: ep.categorie,
          typeCondition: ep.typeCondition,
          lue: false // Chercher seulement les alertes non lues
        });

        if (!exist) {
          await Alerte.create({
            vehicule: ep.vehicule._id,
            categorie: ep.categorie,
            typeCondition: ep.typeCondition,
            message,
            lue: false,
            dateCreation: new Date()
          });

          ep.statut = 'alerte_envoyee';
          await ep.save();

          console.log(`[ALERTE CRÉÉE] EP ${ep._id} Véhicule: ${ep.vehicule.immatriculation}, Catégorie: ${ep.categorie}`);
        } else {
          console.log(`[ALERTE EXISTANTE] Une alerte non lue existe déjà pour ce véhicule et catégorie`);
        }
      }
    }

    console.log('Vérification des alertes terminée ✅');

  } catch (err) {
    console.error('Erreur lors de la vérification des alertes :', err);
  }
}

module.exports = checkAlertes;
