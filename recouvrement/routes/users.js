const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require('../models/User');
const { authenticate, authorize } = require('../middleware/auth');
const Client = require('../models/Client');
const Facture = require('../models/Facture');
const Paiement = require('../models/Paiement');
const Action = require('../models/Action');

// Fonction pour ajouter des données de test
const seedData = async () => {
  try {
    // Supprimer les données existantes
    await Client.deleteMany();
    await Facture.deleteMany();
    await Paiement.deleteMany();
    await User.deleteMany();
    await Action.deleteMany();

    // Ajouter des clients
    const clients = await Client.insertMany([
      { nom: 'Dupont', prenom: 'Jean', email: 'jean.dupont@example.com', telephone: '0123456789', adresse: '123 Rue de la Paix' },
      { nom: 'Martin', prenom: 'Marie', email: 'marie.martin@example.com', telephone: '0987654321', adresse: '456 Avenue des Champs' },
      { nom: 'Durand', prenom: 'Pierre', email: 'pierre.durand@example.com', telephone: '0111111111', adresse: '789 Boulevard Saint-Michel' }
    ]);

    // Ajouter des factures
    const factures = await Facture.insertMany([
      { clientId: clients[0]._id, montant: 150.00, statut: 'impayée' },
      { clientId: clients[1]._id, montant: 200.00, statut: 'payée' },
      { clientId: clients[2]._id, montant: 300.00, statut: 'impayée' }
    ]);

    // Ajouter des paiements
    await Paiement.insertMany([
      { factureId: factures[0]._id, montant: 150.00, date: new Date('2023-02-10') },
      { factureId: factures[1]._id, montant: 200.00, date: new Date('2023-02-28') }
    ]);

    // Ajouter des utilisateurs
    await User.insertMany([
      { name: 'Admin', email: 'admin@example.com', password: 'password', role: 'admin' },
      { name: 'User1', email: 'user1@example.com', password: 'password', role: 'agent' }
    ]);

    // Ajouter des actions
    await Action.insertMany([
      { clientId: clients[0]._id, description: 'Relance par email', date: new Date() },
      { clientId: clients[2]._id, description: 'Appel téléphonique', date: new Date() }
    ]);

    return { message: 'Données de test ajoutées avec succès!' };
  } catch (error) {
    throw new Error('Erreur lors de l\'ajout des données: ' + error.message);
  }
};

// Route de connexion
/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: Connexion utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token généré
 *       401:
 *         description: Identifiants invalides
 */
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ msg: 'Email et mot de passe requis' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password) { // En production, utiliser bcrypt
      return res.status(401).json({ msg: 'Identifiants invalides' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, 'secretkey', { expiresIn: '1h' });
    res.json({ token, user: { id: user._id, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ msg: 'Erreur serveur' });
  }
});

// Route protégée pour admin
/**
 * @swagger
 * /api/users/admin:
 *   get:
 *     summary: Accès admin
 *     responses:
 *       200:
 *         description: Accès accordé
 *       401:
 *         description: Non autorisé
 */
router.get('/admin', authenticate, authorize('admin'), (req, res) => {
  res.json({ message: "Accès accordé à l'admin", user: req.user });
});

// Route pour statistiques
/**
 * @swagger
 * /api/users/stats:
 *   get:
 *     summary: Statistiques
 *     responses:
 *       200:
 *         description: Statistiques récupérées
 */
router.get('/stats', authenticate, authorize('admin', 'manager'), async (req, res) => {
  try {
    const totalClients = await Client.countDocuments();
    const totalFactures = await Facture.countDocuments();
    const facturesImpayees = await Facture.countDocuments({ statut: 'impayée' });
    const totalPaiements = await Paiement.countDocuments();
    const totalActions = await Action.countDocuments();

    res.json({
      totalClients,
      totalFactures,
      facturesImpayees,
      totalPaiements,
      totalActions
    });
  } catch (err) {
    res.status(500).json({ msg: 'Erreur serveur' });
  }
});

// Route temporaire pour seed les données
router.post('/seed', async (req, res) => {
  try {
    const result = await seedData();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
module.exports.seedData = seedData;