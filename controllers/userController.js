const User = require('../models/User');
const bcrypt = require('bcryptjs');

// 📌 Récupérer tous les utilisateurs (admin seulement)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); 
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Récupérer un utilisateur par ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Créer un nouvel utilisateur (admin seulement)
exports.createUser = async (req, res) => {
  try {
    const { username, password, email, phone, role } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const userExist = await User.findOne({ username });
    if (userExist) {
      return res.status(400).json({ message: 'Nom d\'utilisateur déjà utilisé' });
    }

    // Créer le nouvel utilisateur
    const newUser = new User({
      username,
      password, // sera hashé automatiquement par le pre-save
      email: email || '',
      phone: phone || '',
      role: role || 'user'
    });

    await newUser.save();

    // Retourner l'utilisateur sans le mot de passe
    const userResponse = { ...newUser.toObject() };
    delete userResponse.password;

    res.status(201).json({ 
      message: 'Utilisateur créé avec succès', 
      user: userResponse 
    });
  } catch (error) {
    console.error('Erreur création utilisateur:', error);
    res.status(500).json({ message: error.message });
  }
};

// 📌 Mettre à jour un utilisateur (admin)
exports.updateUser = async (req, res) => {
  try {
    const { username, email, phone, role, password } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    if (username) user.username = username;
    if (email) user.email = email;
    if (phone) user.phone = phone;
    if (role) user.role = role;
    if (password) user.password = await bcrypt.hash(password, 10);

    await user.save();

    res.json({ message: 'Utilisateur mis à jour', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Supprimer un utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
