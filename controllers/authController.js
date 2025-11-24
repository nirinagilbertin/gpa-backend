const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    const userExist = await User.findOne({ username });
    if (userExist) return res.status(400).json({ message: 'Utilisateur existe déjà' });

    const user = new User({ username, password }); // bcrypt hash automatiquement
    await user.save();

    res.status(201).json({ message: 'Utilisateur créé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    // ✅ CORRECTION : Inclure le rôle dans le token
    const token = jwt.sign(
      { 
        id: user._id, 
        username: user.username, 
        role: user.role // ← CE CHAMP MANQUE PROBABLEMENT
      },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '24h' }
    );

    res.json({ 
      token, 
      username: user.username,
      role: user.role // ← aussi renvoyer pour le frontend
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// exports.login = async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const user = await User.findOne({ username });

//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(401).json({ message: 'Identifiants invalides' });
//     }

//     const token = jwt.sign(
//       { id: user._id, username: user.username },
//       process.env.JWT_SECRET || 'secretkey',
//       { expiresIn: '24h' }
//     );

//     res.json({ token, username: user.username });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

exports.profile = async (req, res) => {
  try {
    // ✅ req.user.id est défini par le middleware
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier le profil
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id; // Déjà défini par verifyToken
    const { username, email, phone, password } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    // Mettre à jour les champs
    if (username) user.username = username;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (password) user.password = password; // le pre-save hashera automatiquement

    await user.save();

    res.json({ message: 'Profil mis à jour avec succès', user: {
      username: user.username,
      email: user.email,
      phone: user.phone,
      role: user.role
    }});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
