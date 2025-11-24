// seedUser.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/nhgpadb';

const userData = {
  username: process.env.SEED_USER || 'adminoble',
  password: process.env.SEED_PASS || 'admin123',
  role: process.env.SEED_ROLE || 'admin',
  email: process.env.SEED_EMAIL || 'admin@example.com', // ← nouveau
  phone: process.env.SEED_PHONE || '' // facultatif
};

async function run() {
  try {
    console.log('➡️  Connexion à MongoDB:', MONGO_URI);
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Utilisation du modèle User existant ou création temporaire
    let User;
    try {
      User = require('./models/User');
    } catch (e) {
      console.warn('⚠️ models/User.js non trouvé — création d\'un modèle temporaire');
      const userSchema = new mongoose.Schema({
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: { type: String, default: 'user' },
        email: { type: String, required: false },
        phone: { type: String, required: false }
      });
      User = mongoose.model('User', userSchema);
    }

    // Hacher le mot de passe
    const hashed = await bcrypt.hash(userData.password, 10);

    // Upsert: crée l'utilisateur s'il n'existe pas, sinon met à jour password+role+email+phone
    const res = await User.findOneAndUpdate(
      { username: userData.username },
      { $set: {
          password: hashed,
          role: userData.role,
          email: userData.email,
          phone: userData.phone
        }
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    console.log(`✅ Utilisateur seedé: ${res.username} (role: ${res.role})`);
    console.log(`📧 Email: ${res.email || 'non défini'}`);
    console.log(`🔐 Mot de passe (texte) : ${userData.password}`);
    console.log('ℹ️  Si tu veux changer le mot de passe, modifie SEED_PASS dans ton .env ou le script.');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Erreur lors du seed:', err);
    try { await mongoose.disconnect(); } catch (e) {}
    process.exit(1);
  }
}

run();
