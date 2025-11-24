const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Charger les variables d'environnement
dotenv.config();

// Connexion à la base de données
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route d'authentification (login / register)
app.use('/api/auth', require('./routes/auth'));
// NOUVELLES ROUTES POUR L'APP MOBILE - SANS CRYPTAGE
app.use('/api/mobile/auth', require('./routes/authConducteur'));
// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/vehicules', require('./routes/vehicules'));
app.use('/api/trajets', require('./routes/trajets'));
app.use('/api/carburants', require('./routes/carburants'));
app.use('/api/entretiens', require('./routes/entretiens'));
app.use('/api/conducteurs', require('./routes/conducteurs'));
// Entretien programmé et alerte
app.use('/api/entretienProgrammes', require('./routes/entretienProgramme'));
app.use('/api/alertes', require('./routes/alertes'));

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'API Gestion Parc Auto' });
});

// Gestion des erreurs 404 - CORRIGÉ
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erreur serveur interne' });
});

// --- Importer la fonction checkAlertes ---
const checkAlertes = require('./services/checkAlerts');

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);

  // Vérification automatique toutes les 60 secondes
  setInterval(() => {
    console.log('Vérification des alertes programmées...');
    checkAlertes();
  }, 60 * 1000);
});